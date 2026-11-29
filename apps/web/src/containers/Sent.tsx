import { useQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { claimsQuery, usePaymentUpdate } from "../api";
import { Status } from "../components/Status";
import { Button, buttonVariants } from "../components/ui/Button";
import { getClaimLink } from "../utils/getClaimLink";
import { formatSats } from "../utils/numbers";

type Props = { claimId: string; onSendAnother: () => void };

export const Sent = ({ claimId, onSendAnother }: Props) => {
	const { data: claim, refetch } = useQuery({
		...claimsQuery([claimId]),
		select: (claims) => claims[0],
	});

	const claimed = claim?.status === "CLAIMED";

	usePaymentUpdate(claimed ? undefined : claimId, refetch);

	if (!claim) return null;

	return (
		<div className="flex flex-col gap-6">
			<motion.div
				initial={{ scale: 0.6, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ type: "spring", stiffness: 320, damping: 18 }}
				className="bg-orange flex size-16 items-center justify-center rounded-full"
				aria-hidden
			>
				<Check size={32} strokeWidth={3} />
			</motion.div>

			<div>
				<h2 className="text-3xl font-bold">Gift sent</h2>
				<p className="text-ink-muted mt-2 text-lg">
					We emailed <span className="text-ink font-bold break-all">{claim.receiver}</span> your
					note and a link to claim {formatSats(claim.receiverSatsAmount)}.
				</p>
			</div>

			<Status done={claimed} label={claimed ? "They claimed it" : "Waiting for them to claim it"} />

			<div className="flex flex-col gap-2">
				<Button className="w-full text-lg" onClick={onSendAnother}>
					Send another gift
				</Button>
				<a href="/history" className={`${buttonVariants.secondary} w-full`}>
					See your gifts
				</a>
			</div>

			{!claimed && (
				<p className="text-ink-muted text-sm">
					If they never claim it, you can take the sats back from the{" "}
					<a href={getClaimLink(claim.id)} className="text-ink font-bold underline">
						claim page
					</a>
					.
				</p>
			)}
		</div>
	);
};
