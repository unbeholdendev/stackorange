import { Router } from "express";
import z from "zod";
import { markClaimed, releaseWithdraw } from "./claimUpdates";
import { type Claim, ClaimStatus, db } from "./db";
import { invoiceAmountMsat, payInvoice } from "./lightning";

const router = Router();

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

router.get("/", async (req, res) => {
	const { k1, pr } = z.object({ k1: z.string(), pr: z.string() }).parse(req.query);

	const claim = getClaim.get(k1);

	if (!claim || claim.status !== ClaimStatus.PAID) {
		res.json({
			status: "ERROR",
			reason: "Claim not found, already claimed or not paid for yet.",
		});

		return;
	}

	const amountMsat = invoiceAmountMsat(pr);

	if (amountMsat !== claim.receiverSatsAmount * 1000) {
		res.json({
			status: "ERROR",
			reason: `Invoice must be for ${claim.receiverSatsAmount} sats.`,
		});

		return;
	}

	const withdrawKey = crypto.randomUUID();

	if (!lockClaim.get(withdrawKey, Date.now(), k1)) {
		res.json({ status: "ERROR", reason: "Claim is already being withdrawn." });

		return;
	}

	res.json({ status: "OK" });

	await settleWithdraw(withdrawKey, pr);
});

router.get("/:claimId", async (req, res) => {
	const claim = getClaim.get(req.params.claimId);

	if (!claim || claim.status !== ClaimStatus.PAID) {
		res.json({
			status: "ERROR",
			reason: "Claim not found, already claimed or not paid for yet.",
		});

		return;
	}

	const receiverMilliSats = claim.receiverSatsAmount * 1000;

	res.json({
		tag: "withdrawRequest",
		callback: "https://stackorange.com/api/withdraw",
		k1: claim.id,
		defaultDescription: "Orange pill from stackorange.com",
		minWithdrawable: receiverMilliSats,
		maxWithdrawable: receiverMilliSats,
	});
});

export { router };
