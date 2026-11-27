import { decode } from "light-bolt11-decoder";
import z from "zod";

const LIGHTNING_ADDRESS = process.env.LIGHTNING_ADDRESS as string;
const LNURL_API_URL = process.env.LNURL_API_URL as string;
const LNURL_API_TOKEN = process.env.LNURL_API_TOKEN as string;

if (!LIGHTNING_ADDRESS || !LNURL_API_URL || !LNURL_API_TOKEN) {
	throw new Error("LIGHTNING_ADDRESS, LNURL_API_URL and LNURL_API_TOKEN must be set");
}

const lnurlError = z.object({ status: z.literal("ERROR"), reason: z.string() });

const getLnurl = async <T>(url: URL, schema: z.ZodType<T>): Promise<T> => {
	const body = await (await fetch(url, { signal: AbortSignal.timeout(10_000) })).json();
	const error = lnurlError.safeParse(body);

	if (error.success) throw new Error(error.data.reason);

	return schema.parse(body);
};

export const createInvoice = async (amountSats: number) => {
	const [name, domain] = LIGHTNING_ADDRESS.split("@");
	const { callback } = await getLnurl(
		new URL(`https://${domain}/.well-known/lnurlp/${name}`),
		z.object({ tag: z.literal("payRequest"), callback: z.url() }),
	);

	const amountMsat = amountSats * 1000;
	const url = new URL(callback);
	url.searchParams.set("amount", String(amountMsat));

	const { pr } = await getLnurl(url, z.object({ pr: z.string() }));
	const { sections } = decode(pr);
	const amount = sections.find((section) => section.name === "amount");
	const hash = sections.find((section) => section.name === "payment_hash");

	if (amount?.value !== String(amountMsat) || !hash) {
		throw new Error("Invoice does not match the requested amount");
	}

	return { paymentRequest: pr, paymentHash: hash.value };
};

export const invoiceAmountMsat = (invoice: string) => {
	try {
		const amount = decode(invoice).sections.find((section) => section.name === "amount");

		return amount ? Number(amount.value) : null;
	} catch {
		return null;
	}
};

const payment = z.object({ status: z.enum(["succeeded", "failed", "pending"]) });

export type PaymentResult =
	| z.infer<typeof payment>
	| { status: "rejected"; code: number; reason: string }
	| { status: "unknown" };

const paymentsApi = async (path: string, init?: RequestInit): Promise<PaymentResult> => {
	let response: Response;

	try {
		response = await fetch(new URL(path, LNURL_API_URL), {
			...init,
			headers: {
				Authorization: `Bearer ${LNURL_API_TOKEN}`,
				"Content-Type": "application/json",
			},
			signal: AbortSignal.timeout(150_000),
		});
	} catch (err) {
		console.log("Payments API request failed: ", err);

		return { status: "unknown" };
	}

	const body = await response.json().catch(() => null);

	if (response.status >= 400 && response.status < 500) {
		return {
			status: "rejected",
			code: response.status,
			reason: String(body?.error ?? response.statusText),
		};
	}

	const parsed = payment.safeParse(body);

	if (!response.ok || !parsed.success) {
		console.log("Unexpected payments API response: ", response.status);

		return { status: "unknown" };
	}

	return parsed.data;
};

export const payInvoice = (id: string, invoice: string) =>
	paymentsApi("/payments", { method: "POST", body: JSON.stringify({ id, invoice }) });
