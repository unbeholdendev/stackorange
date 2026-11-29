import { getRoutingFee, ROUTING_FEE_PERCENT } from "@repo/shared";
import { useState } from "react";
import { usePaymentUpdate } from "../api";
import { LightningRequest } from "../components/LightningRequest";
import { Status } from "../components/Status";
import { Button } from "../components/ui/Button";
import { useFiatValue } from "../hooks/useFiatValue";
import type { Claim } from "../types";
import { formatSats } from "../utils/numbers";

type Props = { claim: Claim; onUpdate: () => void; onCancel: () => void };

export const Payment = ({ claim, onUpdate, onCancel }: Props) => {
	const [confirmingCancel, setConfirmingCancel] = useState(false);
	const fiat = useFiatValue();

	usePaymentUpdate(claim.id, onUpdate);

	const tip = claim.platformSatsAmount ?? 0;
	const routingFee = getRoutingFee(claim.receiverSatsAmount);
	const total = claim.receiverSatsAmount + tip + routingFee;

	return (
		<div className="flex flex-col gap-6">
			<div>
				<h2 className="text-2xl font-bold">Pay to send the gift</h2>
				<p className="tabular mt-3 text-5xl font-bold tracking-tight">{formatSats(total)}</p>
				{fiat(total) && <p className="text-ink-muted mt-1">{fiat(total)}</p>}
			</div>

			<LightningRequest
				payload={claim.paymentRequest}
				actionLabel="Pay in wallet"
				qrLabel="Or scan with your Lightning wallet"
			/>

			<Status label="Waiting for payment" />

			<dl className="border-line flex flex-col gap-2 border-t pt-4 text-sm">
				<Row label={`Gift for ${claim.receiver}`} value={formatSats(claim.receiverSatsAmount)} />
				{tip > 0 && <Row label="Tip for Stack Orange" value={formatSats(tip)} />}
				<Row label={`Network fee (${ROUTING_FEE_PERCENT}%)`} value={formatSats(routingFee)} />
				<Row label="Total" value={formatSats(total)} strong />
			</dl>

			{confirmingCancel ? (
				<div className="rounded-control bg-surface flex flex-col gap-3 p-4">
					<p className="font-bold">
						Cancel this gift? The invoice still works, so don't pay it afterwards.
					</p>
					<div className="flex gap-2">
						<Button variant="secondary" className="bg-ground flex-1" onClick={onCancel}>
							Yes, cancel
						</Button>
						<Button variant="ghost" className="flex-1" onClick={() => setConfirmingCancel(false)}>
							Keep it
						</Button>
					</div>
				</div>
			) : (
				<Button variant="ghost" onClick={() => setConfirmingCancel(true)}>
					Cancel this gift
				</Button>
			)}
		</div>
	);
};

const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
	<div className={`flex justify-between gap-4 ${strong ? "font-bold" : ""}`}>
		<dt className={`min-w-0 truncate ${strong ? "" : "text-ink-muted"}`}>{label}</dt>
		<dd className="tabular shrink-0">{value}</dd>
	</div>
);
