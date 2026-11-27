import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { decode } from "light-bolt11-decoder";

export const ClaimStatus = {
	AWAITING_PAYMENT: "AWAITING_PAYMENT",
	PAID: "PAID",
	CLAIMED: "CLAIMED",
} as const;

export const ClaimChannel = { EMAIL: "EMAIL", SMS: "SMS" } as const;

export type Claim = {
	id: string;
	paymentRequest: string;
	paymentHash: string | null;
	receiverSatsAmount: number;
	platformSatsAmount: number | null;
	sender: string | null;
	receiver: string;
	message: string | null;
	status: keyof typeof ClaimStatus;
	withdrawKey: string | null;
	channel: keyof typeof ClaimChannel;
	createdAt: number;
	updatedAt: number;
	deletedAt: number | null;
};

mkdirSync("db", { recursive: true });

export const db = new Database("db/stackorange.db");

// Dates are integer milliseconds, as Prisma wrote them before.
db.run(`CREATE TABLE IF NOT EXISTS "Claims" (
	"id" TEXT NOT NULL PRIMARY KEY,
	"paymentRequest" TEXT NOT NULL UNIQUE,
	"receiverSatsAmount" INTEGER NOT NULL,
	"platformSatsAmount" INTEGER,
	"sender" TEXT,
	"receiver" TEXT NOT NULL,
	"message" TEXT,
	"status" TEXT NOT NULL DEFAULT 'AWAITING_PAYMENT',
	"channel" TEXT NOT NULL,
	"createdAt" DATETIME NOT NULL,
	"updatedAt" DATETIME NOT NULL,
	"deletedAt" DATETIME
)`);

const columns = db.query<{ name: string }, []>(`PRAGMA table_info("Claims")`).all();

if (!columns.some((column) => column.name === "paymentHash")) {
	db.transaction(() => {
		db.run(`ALTER TABLE "Claims" ADD COLUMN "paymentHash" TEXT`);
		db.run(`ALTER TABLE "Claims" ADD COLUMN "withdrawKey" TEXT`);
		db.run(`CREATE UNIQUE INDEX "Claims_paymentHash_key" ON "Claims"("paymentHash")`);
		db.run(`CREATE UNIQUE INDEX "Claims_withdrawKey_key" ON "Claims"("withdrawKey")`);

		const setHash = db.query(`UPDATE "Claims" SET "paymentHash" = ? WHERE "id" = ?`);

		for (const { id, paymentRequest } of db
			.query<Pick<Claim, "id" | "paymentRequest">, []>(
				`SELECT "id", "paymentRequest" FROM "Claims"`,
			)
			.all()) {
			const hash = decode(paymentRequest).sections.find(
				(section) => section.name === "payment_hash",
			);

			if (hash) setHash.run(hash.value, id);
		}
	})();
}
