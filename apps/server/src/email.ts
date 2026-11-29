import nodemailer from "nodemailer";
import type { MailOptions } from "nodemailer/lib/sendmail-transport";
import type { Claim } from "./db";

const SITE_URL = process.env.SITE_URL as string;

const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST,
	port: Number(process.env.SMTP_PORT) || 465,
	secure: true,
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASSWORD,
	},
});

const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const INK = "#14110f";
const MUTED = "#5e5852";

export const renderEmail = (claim: Claim) => {
	const sender = claim.sender?.trim() || "Someone";
	const amount = `${claim.receiverSatsAmount.toLocaleString("en-US")} sats`;
	const message = claim.message?.trim();
	const link = `${SITE_URL}/claim?id=${claim.id}`;
	const year = new Date().getFullYear();

	const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(sender)} sent you bitcoin</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f3f0;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(sender)} sent you ${amount}. Claim them with a free wallet app.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f3f0;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;background-color:#ffffff;border-radius:24px;">
<tr><td style="padding:36px 28px;font-family:${FONT};color:${INK};">
<p style="margin:0 0 32px;font-size:16px;font-weight:bold;">Stack Orange</p>
<p style="margin:0;font-size:18px;font-weight:bold;color:${MUTED};">${escapeHtml(sender)} sent you</p>
<p style="margin:4px 0 0;font-size:44px;line-height:1.1;font-weight:bold;letter-spacing:-1px;">${amount}</p>
<p style="margin:8px 0 0;font-size:16px;line-height:1.5;color:${MUTED};">Sats are small pieces of bitcoin. They're yours to keep.</p>
${
	message
		? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;">
<tr><td style="background-color:#fef0dc;border-radius:16px;padding:20px 22px;">
<p style="margin:0;font-size:18px;line-height:1.5;">${escapeHtml(message).replaceAll("\n", "<br>")}</p>
<p style="margin:12px 0 0;font-size:16px;font-weight:bold;">&mdash; ${escapeHtml(sender)}</p>
</td></tr>
</table>`
		: ""
}
<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:32px;">
<tr><td style="background-color:#f7931a;border-radius:16px;">
<a ses:no-track href="${link}" target="_blank" style="display:inline-block;padding:15px 28px;font-family:${FONT};font-size:17px;font-weight:bold;color:${INK};text-decoration:none;">Claim your sats</a>
</td></tr>
</table>
<p style="margin:20px 0 0;font-size:15px;line-height:1.5;color:${MUTED};">You'll need a free wallet app. The link shows you which one and walks you through it.</p>
<p style="margin:24px 0 0;font-size:13px;line-height:1.5;color:${MUTED};">Button not working? Open this link:<br><a ses:no-track href="${link}" style="color:${INK};word-break:break-all;">${link}</a></p>
</td></tr>
</table>
<p style="margin:20px 0 0;font-family:${FONT};font-size:12px;line-height:1.5;color:${MUTED};">You got this email because ${escapeHtml(sender)} sent you a gift with Stack Orange.<br>&copy; ${year} Stack Orange</p>
</td></tr>
</table>
</body>
</html>`;

	const text = [
		`${sender} sent you ${amount}.`,
		message ? `\n"${message}"\n— ${sender}` : "",
		`\nClaim them here: ${link}`,
		"You'll need a free wallet app. The link shows you which one and walks you through it.",
	]
		.filter(Boolean)
		.join("\n");

	return { subject: `${sender} sent you bitcoin`, html, text };
};

const sendEmail = async (claim: Claim) => {
	const emailParams: MailOptions = {
		from: `"Stack Orange" <${process.env.SMTP_FROM}>`,
		to: claim.receiver,
		...renderEmail(claim),
	};

	if (process.env.NODE_ENV !== "production") {
		console.log("Not running prod, logging email params");
		console.log("Email params: ", { ...emailParams, html: "<truncated>" });

		return;
	}

	const info = await transporter.sendMail(emailParams);

	console.log("Email sent: ", info.messageId);
};

export { sendEmail };
