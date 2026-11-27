import { History, Pill } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Link } from "../components/ui/Link";
import type { Claim } from "../types";
import { getClaimLink } from "../utils/getClaimLink";
import { formatNumber } from "../utils/numbers";
import { SuccessIcon } from "./SuccessIcon";

type Props = {
	claim: Claim;
	onCancel: () => void;
};

export const PaymentSuccess = ({ claim, onCancel }: Props) => {
	return (
		<>
			<SuccessIcon />

			<p className="mb-2 text-center text-2xl font-bold">Orange pill sucessfully sent!</p>

			<p className="text-white-muted mb-8 text-center text-lg">
				{claim.receiver} will receive instructions on how to claim their{" "}
				{formatNumber(claim.receiverSatsAmount)} sats.
			</p>

			<div className="border-white-muted/50 bg-background mb-8 rounded-lg border p-2">
				<p className="mb-2 font-bold">Claim link for unclaimed sats</p>

				<p className="text-white-muted mb-2 text-sm">
					If the sats aren't claimed within the timeframe you consider reasonable, you can reclaim
					them yourself.
				</p>

				<Link href={getClaimLink(claim.id)} target="_blank" rel="noreferrer" showExternalIcon>
					Reclaim sats
				</Link>
			</div>

			<Button className="mt-2 w-full items-center gap-2" onClick={onCancel}>
				<Pill size={18} />
				<span>Send another orange pill</span>
			</Button>

			<Button
				className="mt-2 w-full items-center gap-2"
				variant="secondary"
				onClick={() => {
					window.location.href = "/history";
				}}
			>
				<History size={18} />
				<span>View orange pill history</span>
			</Button>
		</>
	);
};
