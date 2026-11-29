import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import useLocalStorageState from "use-local-storage-state";
import { claimsQuery, queryClient } from "../api";
import { Button } from "../components/ui/Button";
import { HISTORY_CLAIM_IDS_KEY, LAST_ACTIVE_CLAIM_ID_KEY } from "../constants";
import type { Claim } from "../types";
import { GiftForm } from "./GiftForm";
import { Payment } from "./Payment";
import { Sent } from "./Sent";

export const CreateClaim = () => (
	<QueryClientProvider client={queryClient}>
		<MotionConfig reducedMotion="user">
			<CreateClaimComponent />
		</MotionConfig>
	</QueryClientProvider>
);

const CreateClaimComponent = () => {
	const [unpaidClaimId, setUnpaidClaimId, { removeItem }] =
		useLocalStorageState<string>(LAST_ACTIVE_CLAIM_ID_KEY);
	const [, setHistory] = useLocalStorageState<string[]>(HISTORY_CLAIM_IDS_KEY);
	const [sentClaimId, setSentClaimId] = useState<string>();
	const shownUnpaidId = useRef<string>(undefined);

	const {
		data: unpaidClaim,
		isSuccess,
		isError,
		isFetching,
		refetch,
	} = useQuery({
		...claimsQuery(unpaidClaimId ? [unpaidClaimId] : []),
		enabled: !!unpaidClaimId,
		select: (claims) => claims[0],
	});

	useEffect(() => {
		if (!unpaidClaimId || !isSuccess) return;

		if (unpaidClaim?.status === "AWAITING_PAYMENT") {
			shownUnpaidId.current = unpaidClaimId;
			return;
		}

		if (unpaidClaim && shownUnpaidId.current === unpaidClaimId) setSentClaimId(unpaidClaimId);
		removeItem();
	}, [unpaidClaimId, isSuccess, unpaidClaim, removeItem]);

	const onCreated = (claim: Claim) => {
		queryClient.setQueryData(claimsQuery([claim.id]).queryKey, [claim]);
		setUnpaidClaimId(claim.id);
		setHistory((ids = []) => [...ids, claim.id]);
	};

	const reset = () => {
		setSentClaimId(undefined);
		removeItem();
	};

	if (sentClaimId) return <Sent claimId={sentClaimId} onSendAnother={reset} />;

	if (!unpaidClaimId) return <GiftForm onCreated={onCreated} />;

	if (unpaidClaim?.status === "AWAITING_PAYMENT")
		return <Payment claim={unpaidClaim} onUpdate={refetch} onCancel={reset} />;

	if (isError)
		return (
			<div className="flex flex-col gap-4" role="alert">
				<h2 className="text-2xl font-bold">We couldn't load your unpaid gift</h2>
				<p className="text-ink-muted">
					Its invoice may still be waiting for payment. Check your connection and try again.
				</p>
				<Button className="w-full" onClick={() => refetch()} disabled={isFetching}>
					{isFetching ? "Trying again…" : "Try again"}
				</Button>
				<Button variant="ghost" onClick={reset}>
					Start a new gift instead
				</Button>
			</div>
		);

	return <div className="h-96" aria-busy="true" />;
};
