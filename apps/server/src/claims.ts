import { on } from "node:events";
import { getRoutingFee } from "@repo/shared";
import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import { z } from "zod";
import { PAYMENT_SUCCESS_EVENT } from "./constants";
import { type Claim, ClaimChannel, db } from "./db";
import { ee } from "./eventEmitter";
import { createInvoice } from "./lightning";

const getClaims = db.query<Claim, [string]>(
	"SELECT * FROM Claims WHERE id IN (SELECT value FROM json_each(?)) ORDER BY createdAt DESC",
);

const insertClaim = db.query<Claim, (string | number | null)[]>(
	"INSERT INTO Claims (id, paymentRequest, paymentHash, channel, platformSatsAmount, sender, receiver, receiverSatsAmount, message, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *",
);

export const claimInput = z.object({
	channel: z.enum(ClaimChannel),
	sender: z.string(),
	receiver: z.string(),
	message: z.string(),
	receiverSatsAmount: z.number(),
	platformSatsAmount: z.number().nullable(),
});

export type ClaimInput = z.infer<typeof claimInput>;

const claims = new Hono();

claims.get("/", (c) => c.json(getClaims.all(JSON.stringify(c.req.queries("id") ?? []))));

claims.post("/", async (c) => {
	const input = claimInput.safeParse(await c.req.json().catch(() => null));

	if (!input.success) {
		return c.json({ error: z.prettifyError(input.error) }, 400);
	}

	const { channel, platformSatsAmount, message, sender, receiver, receiverSatsAmount } = input.data;

	const invoice = await createInvoice(
		receiverSatsAmount + (platformSatsAmount ?? 0) + getRoutingFee(receiverSatsAmount),
	);
	const now = Date.now();

	return c.json(
		insertClaim.get(
			crypto.randomUUID(),
			invoice.paymentRequest,
			invoice.paymentHash,
			channel,
			platformSatsAmount,
			sender,
			receiver,
			receiverSatsAmount,
			message,
			now,
			now,
		),
	);
});

claims.get("/:id/events", (c) => {
	const id = c.req.param("id");

	return streamSSE(c, async (stream) => {
		const aborted = new AbortController();
		stream.onAbort(() => aborted.abort());

		// Bun closes idle connections.
		const ping = setInterval(() => void stream.write(": ping\n\n"), 15_000);

		try {
			for await (const [changed] of on(ee, PAYMENT_SUCCESS_EVENT, { signal: aborted.signal })) {
				if (changed === id) await stream.writeSSE({ data: id });
			}
		} catch {
			// on() rejects with an AbortError once the client leaves.
		} finally {
			clearInterval(ping);
		}
	});
});

export { claims };
