import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import useLocalStorageState from "use-local-storage-state";
import { claimsQuery, queryClient } from "../api";
import { buttonVariants } from "../components/ui/Button";
import { HISTORY_CLAIM_IDS_KEY } from "../constants";
import type { ClaimStatus } from "../types";
import { getTimeAgo } from "../utils/dates";
import { getClaimLink } from "../utils/getClaimLink";
import { formatSats } from "../utils/numbers";

type Filter = "ALL" | ClaimStatus;

const STATUS: Record<ClaimStatus, { label: string; className: string }> = {
	AWAITING_PAYMENT: { label: "Not paid", className: "bg-surface text-ink-muted" },
	PAID: { label: "Unclaimed", className: "bg-orange-soft text-ink" },
	CLAIMED: { label: "Claimed", className: "bg-green-soft text-green" },
};

const FILTERS: { value: Filter; label: string }[] = [
	{ value: "ALL", label: "All" },
	{ value: "PAID", label: "Unclaimed" },
	{ value: "CLAIMED", label: "Claimed" },
	{ value: "AWAITING_PAYMENT", label: "Not paid" },
];

export const History = () => (
	<QueryClientProvider client={queryClient}>
		<HistoryComponent />
	</QueryClientProvider>
);

const HistoryComponent = () => {
	const [filter, setFilter] = useState<Filter>("ALL");
	const [claimIds = []] = useLocalStorageState<string[]>(HISTORY_CLAIM_IDS_KEY);

	const { data: claims = [], isPending } = useQuery({
		...claimsQuery(claimIds),
		enabled: claimIds.length > 0,
		refetchOnWindowFocus: true,
	});

	if (claimIds.length > 0 && isPending) return <div className="h-64" aria-busy="true" />;

	if (claims.length === 0)
		return (
			<div className="rounded-panel bg-surface p-8">
				<p className="text-xl font-bold">No gifts yet</p>
				<p className="text-ink-muted mt-1">Gifts you send from this browser show up here.</p>
				<a href="/" className={`${buttonVariants.primary} mt-5`}>
					Send your first gift
				</a>
			</div>
		);

	const count = (value: Filter) =>
		value === "ALL" ? claims.length : claims.filter((claim) => claim.status === value).length;
	const visible = filter === "ALL" ? claims : claims.filter((claim) => claim.status === filter);

	return (
		<div className="flex flex-col gap-6">
			<fieldset className="-mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
				<legend className="sr-only">Filter gifts</legend>
				{FILTERS.map(({ value, label }) => (
					<button
						key={value}
						type="button"
						aria-pressed={filter === value}
						onClick={() => setFilter(value)}
						className="border-line hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ground flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 font-bold transition-colors"
					>
						{label}
						<span className="tabular text-sm opacity-70">{count(value)}</span>
					</button>
				))}
			</fieldset>

			{visible.length === 0 ? (
				<p className="text-ink-muted py-8 text-center">No gifts here.</p>
			) : (
				<ul className="divide-line border-line divide-y border-y">
					{visible.map((claim) => (
						<li key={claim.id}>
							<a
								href={getClaimLink(claim.id)}
								className="group hover:bg-surface sm:rounded-control flex items-center gap-4 py-4 transition-colors sm:-mx-4 sm:px-4"
							>
								<div className="min-w-0 flex-1">
									<p className="truncate font-bold">{claim.receiver}</p>
									<p className="text-ink-muted mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
										<span
											className={`rounded-full px-2.5 py-0.5 font-bold ${STATUS[claim.status].className}`}
										>
											{STATUS[claim.status].label}
										</span>
										{getTimeAgo(claim.createdAt)}
									</p>
								</div>

								<div className="shrink-0 text-right">
									<p className="tabular font-bold">{formatSats(claim.receiverSatsAmount)}</p>
									{!!claim.platformSatsAmount && (
										<p className="tabular text-ink-muted text-sm">
											+{formatSats(claim.platformSatsAmount)} tip
										</p>
									)}
								</div>

								<ChevronRight
									size={18}
									className="text-ink-muted shrink-0 transition-transform group-hover:translate-x-0.5"
									aria-hidden
								/>
							</a>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};
