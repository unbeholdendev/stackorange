import { getRoutingFee } from "@repo/shared";
import { z } from "zod";
import { type Claim, ClaimChannel, db } from "../db";
import { lnGrpcClient, promisifyGrpc } from "../lndClient";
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

			const result = await promisifyGrpc(lnGrpcClient.AddInvoice.bind(lnGrpcClient), {
				memo: "Stack orange invoice",
				value: receiverSatsAmount + (platformSatsAmount ?? 0) + getRoutingFee(receiverSatsAmount),
			});

			if (!result) {
				throw new Error("Error generating invoice.");
			}

			const now = Date.now();

			return db
				.query<Claim, (string | number | null)[]>(
					"INSERT INTO Claims (id, paymentRequest, channel, platformSatsAmount, sender, receiver, receiverSatsAmount, message, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *",
				)
				.get(
					crypto.randomUUID(),
					result.paymentRequest,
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
