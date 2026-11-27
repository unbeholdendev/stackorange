import { PAYMENT_SUCCESS_EVENT } from "./constants";
import { type Claim, db } from "./db";
import { sendEmail } from "./email";
import { ee } from "./eventEmitter";

const markPaidQuery = db.query<Claim, [number, string]>(
	"UPDATE Claims SET status = 'PAID', updatedAt = ? WHERE paymentHash = ? AND status = 'AWAITING_PAYMENT' RETURNING *",
);

const markClaimedQuery = db.query<Claim, [number, string]>(
	"UPDATE Claims SET status = 'CLAIMED', updatedAt = ? WHERE withdrawKey = ? AND status = 'PAID' RETURNING *",
);

const releaseWithdrawQuery = db.query<Claim, [number, string]>(
	"UPDATE Claims SET withdrawKey = NULL, updatedAt = ? WHERE withdrawKey = ? AND status = 'PAID' RETURNING *",
);

export const markPaid = async (paymentHash: string) => {
	const claim = markPaidQuery.get(Date.now(), paymentHash);

	if (!claim) return;

	ee.emit(PAYMENT_SUCCESS_EVENT, claim.paymentRequest);

	// todo: handle multiple platforms
	await sendEmail(claim).catch((err) => console.log("Error sending email: ", err));
};

export const markClaimed = (withdrawKey: string) => {
	const claim = markClaimedQuery.get(Date.now(), withdrawKey);

	if (claim) ee.emit(PAYMENT_SUCCESS_EVENT, claim.paymentRequest);
};

export const releaseWithdraw = (withdrawKey: string) => {
	releaseWithdrawQuery.get(Date.now(), withdrawKey);
};
