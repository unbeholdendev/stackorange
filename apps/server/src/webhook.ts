import { createHmac, timingSafeEqual } from "node:crypto";
import { Hono } from "hono";
import z from "zod";
import { markClaimed, markPaid, releaseWithdraw } from "./claimUpdates";

const LNURL_WEBHOOK_SECRET = process.env.LNURL_WEBHOOK_SECRET as string;

if (!LNURL_WEBHOOK_SECRET) throw new Error("LNURL_WEBHOOK_SECRET is not set");

const key = Buffer.from(LNURL_WEBHOOK_SECRET.replace(/^whsec_/, ""), "base64");

const TOLERANCE_SECONDS = 5 * 60;

// https://www.standardwebhooks.com
const verified = (headers: Headers, body: string) => {
	const id = headers.get("webhook-id");
	const timestamp = headers.get("webhook-timestamp") ?? "";

	if (!id || !(Math.abs(Date.now() / 1000 - Number(timestamp)) <= TOLERANCE_SECONDS)) return false;

	const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest();

	return (headers.get("webhook-signature") ?? "").split(" ").some((signature) => {
		const [version, value = ""] = signature.split(",");
		const given = Buffer.from(value, "base64");

		return version === "v1" && given.length === expected.length && timingSafeEqual(given, expected);
	});
};

const event = z.discriminatedUnion("type", [
	z.object({
		type: z.literal("payment.received"),
		data: z.object({ payment_hash: z.string() }),
	}),
	z.object({
		type: z.enum(["payment.sent", "payment.failed"]),
		data: z.object({ id: z.string() }),
	}),
]);

const webhook = new Hono();

webhook.post("/", async (c) => {
	const body = await c.req.text();

	if (!verified(c.req.raw.headers, body)) {
		return c.body(null, 401);
	}

	const parsed = event.safeParse(JSON.parse(body));

	if (!parsed.success) {
		return c.body(null, 204);
	}

	const { type, data } = parsed.data;

	if (type === "payment.received") {
		await markPaid(data.payment_hash);
	} else if (type === "payment.sent") {
		markClaimed(data.id);
	} else {
		releaseWithdraw(data.id);
	}

	return c.body(null, 204);
});

export { webhook };
