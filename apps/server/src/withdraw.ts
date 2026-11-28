import { Hono } from "hono";
import z from "zod";
import { markClaimed, releaseWithdraw } from "./claimUpdates";
import { type Claim, ClaimStatus, db } from "./db";
import { invoiceAmountMsat, payInvoice } from "./lightning";

const SITE_URL = process.env.SITE_URL as string;

const withdraw = new Hono();

const getClaim = db.query<Claim, [string]>("SELECT * FROM Claims WHERE id = ?");

const lockClaim = db.query<Claim, [string, number, string]>(
	"UPDATE Claims SET withdrawKey = ?, updatedAt = ? WHERE id = ? AND status = 'PAID' AND withdrawKey IS NULL RETURNING *",
);

const RETRY_DELAYS = [10_000, 60_000, 300_000];

const settleWithdraw = async (withdrawKey: string, invoice: string) => {
	let result = await payInvoice(withdrawKey, invoice);

	if (result.status === "rejected") {
		console.log("Payment rejected: ", result.reason);
		releaseWithdraw(withdrawKey);

		return;
	}

	// Only a resend of the same id is safe here: the first request may still be executing.
	for (const delay of RETRY_DELAYS) {
		if (result.status !== "unknown" && result.status !== "rejected") break;

		await Bun.sleep(delay);
		result = await payInvoice(withdrawKey, invoice);
	}

	if (result.status === "succeeded") {
		markClaimed(withdrawKey);
	} else if (result.status === "failed") {
		releaseWithdraw(withdrawKey);
	} else if (result.status !== "pending") {
		console.log(`Withdraw ${withdrawKey} unresolved; resend its payment with the same id`);
	}
};

withdraw.get("/", (c) => {
	const { k1, pr } = z.object({ k1: z.string(), pr: z.string() }).parse(c.req.query());

	const claim = getClaim.get(k1);

	if (!claim || claim.status !== ClaimStatus.PAID) {
		return c.json({
			status: "ERROR",
			reason: "Claim not found, already claimed or not paid for yet.",
		});
	}

	const amountMsat = invoiceAmountMsat(pr);

	if (amountMsat !== claim.receiverSatsAmount * 1000) {
		return c.json({
			status: "ERROR",
			reason: `Invoice must be for ${claim.receiverSatsAmount} sats.`,
		});
	}

	const withdrawKey = crypto.randomUUID();

	if (!lockClaim.get(withdrawKey, Date.now(), k1)) {
		return c.json({ status: "ERROR", reason: "Claim is already being withdrawn." });
	}

	void settleWithdraw(withdrawKey, pr);

	return c.json({ status: "OK" });
});

withdraw.get("/:claimId", (c) => {
	const claim = getClaim.get(c.req.param("claimId"));

	if (!claim || claim.status !== ClaimStatus.PAID) {
		return c.json({
			status: "ERROR",
			reason: "Claim not found, already claimed or not paid for yet.",
		});
	}

	const receiverMilliSats = claim.receiverSatsAmount * 1000;

	return c.json({
		tag: "withdrawRequest",
		callback: `${SITE_URL}/api/withdraw`,
		k1: claim.id,
		defaultDescription: `Orange pill from ${new URL(SITE_URL).host}`,
		minWithdrawable: receiverMilliSats,
		maxWithdrawable: receiverMilliSats,
	});
});

export { withdraw };
