import { PAYMENT_SUCCESS_EVENT } from "./constants";
import { type Claim, db } from "./db";
import { sendEmail } from "./email";
import { ee } from "./eventEmitter";

export const handleIncomingPayment = async (paymentRequest: string) => {
	const claim = db
		.query<Claim, [number, string]>(
			"UPDATE Claims SET status = 'PAID', updatedAt = ? WHERE paymentRequest = ? AND status = 'AWAITING_PAYMENT' RETURNING *",
		)
		.get(Date.now(), paymentRequest);

	if (!claim) return;

	ee.emit(PAYMENT_SUCCESS_EVENT, paymentRequest);

	// todo: handle multiple platforms
	await sendEmail(claim);
};
