import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";

export const ClaimStatus = {
	AWAITING_PAYMENT: "AWAITING_PAYMENT",
	PAID: "PAID",
	CLAIMED: "CLAIMED",
} as const;

export const ClaimChannel = { EMAIL: "EMAIL", SMS: "SMS" } as const;

export type Claim = {
	id: string;
	paymentRequest: string;
	receiverSatsAmount: number;
	platformSatsAmount: number | null;
	sender: string | null;
	receiver: string;
	message: string | null;
	status: keyof typeof ClaimStatus;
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
