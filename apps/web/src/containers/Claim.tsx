import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { bech32 } from "bech32";
import { Check, ChevronDown } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import queryString from "query-string";
import type { ReactNode } from "react";
import { claimsQuery, queryClient, usePaymentUpdate } from "../api";
import { LightningRequest } from "../components/LightningRequest";
import { Status } from "../components/Status";
import { buttonVariants } from "../components/ui/Button";
import { API_URL } from "../constants";
import { useFiatValue } from "../hooks/useFiatValue";
import type { Claim as ClaimType } from "../types";
import { formatSats } from "../utils/numbers";

const OTHER_WALLETS = [
	{
		name: "Phoenix",
		note: "Simple, and only you control the funds",
		link: "https://phoenix.acinq.co",
	},
	{ name: "Zeus", note: "More features, for experienced users", link: "https://zeusln.com" },
	{ name: "Aqua", note: "Also supports the Liquid network", link: "https://aqua.net" },
];

export const Claim = () => (
	<QueryClientProvider client={queryClient}>
		<MotionConfig reducedMotion="user">
			<ClaimComponent />
		</MotionConfig>
	</QueryClientProvider>
);

const ClaimComponent = () => {
	const id = queryString.parse(window.location.search).id;
	const validId = typeof id === "string" && id.length > 0 ? id : undefined;

	const {
		data: claim,
		isPending,
		refetch,
	} = useQuery({
		...claimsQuery(validId ? [validId] : []),
		enabled: !!validId,
		refetchOnWindowFocus: true,
		select: (claims) => claims[0],
	});

	usePaymentUpdate(claim && claim.status !== "CLAIMED" ? claim.id : undefined, refetch);

	if (validId && isPending) return <div className="h-[32rem]" aria-busy="true" />;

	if (!claim)
		return (
			<Notice title="This gift link doesn't work">
				Check that you opened the whole link from the email. If it still doesn't work, ask the
				person who sent it.
			</Notice>
		);

	if (claim.status === "AWAITING_PAYMENT")
		return (
			<Notice title="This gift isn't ready yet">
				{claim.sender || "The sender"} hasn't finished paying for it. This page updates as soon as
				they do.
				<div className="mt-6">
					<Status label="Waiting for payment" />
				</div>
			</Notice>
		);

	return <Gift claim={claim} />;
};

const Gift = ({ claim }: { claim: ClaimType }) => {
	const fiat = useFiatValue();
	const claimed = claim.status === "CLAIMED";
	const from = claim.sender?.trim() || "Someone";

	return (
		<div className="flex flex-col gap-8">
			<header>
				<p className="text-ink-muted text-lg font-bold">
					{claimed ? "Claimed" : `${from} sent you`}
				</p>
				<h1 className="tabular mt-1 text-6xl font-bold sm:text-7xl">
					{formatSats(claim.receiverSatsAmount)}
				</h1>
				<p className="text-ink-muted mt-2 text-lg">
					{fiat(claim.receiverSatsAmount) && `${fiat(claim.receiverSatsAmount)} in bitcoin. `}
					Sats are small pieces of bitcoin.
				</p>
			</header>

			{claim.message?.trim() && (
				<figure className="rounded-panel bg-orange-soft p-6">
					<blockquote className="text-xl leading-relaxed whitespace-pre-line">
						{claim.message}
					</blockquote>
					<figcaption className="mt-3 font-bold">— {from}</figcaption>
				</figure>
			)}

			{claimed ? <Claimed /> : <ClaimSteps claim={claim} />}
		</div>
	);
};

const ClaimSteps = ({ claim }: { claim: ClaimType }) => {
	const withdrawLink = new URL(`${API_URL}/api/withdraw/${claim.id}`, window.location.origin).href;
	const lnurl = bech32
		.encode("lnurl", bech32.toWords(new TextEncoder().encode(withdrawLink)), 1023)
		.toUpperCase();

	return (
		<ol className="flex flex-col gap-8">
			<Step number={1} title="Get a wallet app">
				<p className="text-ink-muted">
					It's free and takes a minute. Wallet of Satoshi is the simplest place to start.
				</p>
				<a
					href="https://walletofsatoshi.com"
					target="_blank"
					rel="noreferrer"
					className={`${buttonVariants.secondary} mt-4 w-full`}
				>
					Get Wallet of Satoshi
				</a>

				<details className="group mt-3">
					<summary className="text-ink-muted hover:text-ink flex cursor-pointer list-none items-center gap-1.5 font-bold">
						Prefer another wallet?
						<ChevronDown
							size={16}
							className="transition-transform group-open:rotate-180"
							aria-hidden
						/>
					</summary>
					<ul className="divide-line rounded-control border-line mt-3 flex flex-col divide-y border">
						{OTHER_WALLETS.map((wallet) => (
							<li key={wallet.name}>
								<a
									href={wallet.link}
									target="_blank"
									rel="noreferrer"
									className="hover:bg-surface flex flex-col px-4 py-3"
								>
									<span className="font-bold">{wallet.name}</span>
									<span className="text-ink-muted text-sm">{wallet.note}</span>
								</a>
							</li>
						))}
					</ul>
				</details>
			</Step>

			<Step number={2} title="Claim your sats">
				<p className="text-ink-muted mb-4">
					Tap the button to open your wallet and accept the sats.
				</p>
				<LightningRequest
					payload={lnurl}
					actionLabel="Open in wallet"
					qrLabel="On a computer? Scan this with the wallet on your phone."
				/>
				<div className="mt-4">
					<Status label="Waiting for your wallet" />
				</div>
			</Step>
		</ol>
	);
};

const Step = ({
	number,
	title,
	children,
}: {
	number: number;
	title: string;
	children: ReactNode;
}) => (
	<li className="flex gap-4">
		<span className="tabular bg-ink text-ground flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
			{number}
		</span>
		<div className="min-w-0 flex-1">
			<h2 className="pt-0.5 text-xl font-bold">{title}</h2>
			<div className="mt-1">{children}</div>
		</div>
	</li>
);

const Claimed = () => (
	<motion.div
		initial={{ opacity: 0, y: 8 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
		className="rounded-panel bg-green-soft text-green flex items-start gap-4 p-6"
		role="status"
	>
		<Check size={28} strokeWidth={3} className="shrink-0" aria-hidden />
		<div>
			<p className="text-xl font-bold">They're in your wallet</p>
			<p className="mt-1">Open the app to see them. Below are a few ideas for what to do next.</p>
		</div>
	</motion.div>
);

const Notice = ({ title, children }: { title: string; children: ReactNode }) => (
	<div className="py-8">
		<h1 className="text-4xl font-bold">{title}</h1>
		<div className="text-ink-muted mt-3 text-lg">{children}</div>
	</div>
);
