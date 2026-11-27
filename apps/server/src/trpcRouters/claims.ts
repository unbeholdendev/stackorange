import { getRoutingFee } from "@repo/shared";
import { z } from "zod";
import { type Claim, ClaimChannel, db } from "../db";
import { createInvoice } from "../lightning";
import { publicProcedure, router } from "../trpc";

const claimsRouter = router({
	getClaimsByIds: publicProcedure.input(z.array(z.string())).query(({ input: claimIds }) => {
		return db
			.query<Claim, [string]>(
				"SELECT * FROM Claims WHERE id IN (SELECT value FROM json_each(?)) ORDER BY createdAt DESC",
			)
			.all(JSON.stringify(claimIds));
	}),
	createClaim: publicProcedure
		.input(
			z.object({
				channel: z.enum(ClaimChannel),
				sender: z.string(),
				receiver: z.string(),
				message: z.string(),
				receiverSatsAmount: z.number(),
				platformSatsAmount: z.number().nullable(),
			}),
		)
		.mutation(async ({ input }) => {
			const { channel, platformSatsAmount, message, sender, receiver, receiverSatsAmount } = input;

			const invoice = await createInvoice(
				receiverSatsAmount + (platformSatsAmount ?? 0) + getRoutingFee(receiverSatsAmount),
			);
			const now = Date.now();

			return db
				.query<Claim, (string | number | null)[]>(
					"INSERT INTO Claims (id, paymentRequest, paymentHash, channel, platformSatsAmount, sender, receiver, receiverSatsAmount, message, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *",
				)
				.get(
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
				);
		}),
});

export { claimsRouter };
