import express, { Router } from "express";
import { Webhook } from "standardwebhooks";
import z from "zod";
import { markClaimed, markPaid, releaseWithdraw } from "./claimUpdates";

const LNURL_WEBHOOK_SECRET = process.env.LNURL_WEBHOOK_SECRET as string;

if (!LNURL_WEBHOOK_SECRET) throw new Error("LNURL_WEBHOOK_SECRET is not set");

const webhook = new Webhook(LNURL_WEBHOOK_SECRET);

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

const router = Router();

router.post("/", express.text({ type: "application/json" }), async (req, res) => {
	let payload: unknown;

	try {
		payload = webhook.verify(req.body, req.headers as Record<string, string>);
	} catch {
		res.sendStatus(401);

		return;
	}

	const parsed = event.safeParse(payload);

	if (!parsed.success) {
		res.sendStatus(204);

		return;
	}

	const { type, data } = parsed.data;

	if (type === "payment.received") {
		await markPaid(data.payment_hash);
	} else if (type === "payment.sent") {
		markClaimed(data.id);
	} else {
		releaseWithdraw(data.id);
	}

	res.sendStatus(204);
});

export { router };
