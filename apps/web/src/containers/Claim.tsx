import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { bech32 } from "bech32";
import { Layers } from "lucide-react";
import queryString from "query-string";
import { useEffect, useMemo } from "react";
import { claimsQuery, queryClient, usePaymentUpdate } from "../api";
import { PaymentInfo } from "../components/PaymentInfo";
import { PaymentWait } from "../components/PaymentWait";
import { API_URL } from "../constants";
import { useBitcoinExchangeRate } from "../hooks/useBitcoinExchangeRate";
import { getBitcoinFiatValue } from "../utils/getBitcoinFiatValue";
import { formatCurrency, formatNumber } from "../utils/numbers";
import { SuccessIcon } from "./SuccessIcon";
import { WaitIcon } from "./WaitIcon";

export const Claim = () => {
	return (
		<QueryClientProvider client={queryClient}>
			<ClaimComponent />
		</QueryClientProvider>
	);
};

const ClaimComponent = () => {
	const id = queryString.parse(window.location.search).id as string | undefined;
	const { usdExchangeRate, fetchExchangeRate } = useBitcoinExchangeRate();

	const { data: claims = [], refetch } = useQuery({
		...claimsQuery([id as string]),
		enabled: !!id,
		refetchOnWindowFocus: true,
	});

	const claim = useMemo(() => claims[0], [claims]);
	const waiting = claim && claim.status !== "CLAIMED";

	usePaymentUpdate(waiting ? claim.id : undefined, refetch);

	useEffect(() => {
		if (waiting) fetchExchangeRate();
	}, [waiting, fetchExchangeRate]);

	const withdrawLink = new URL(`${API_URL}/api/withdraw/${id}`, window.location.origin).href;

	const withdrawLinkLnurl = bech32
		.encode("lnurl", bech32.toWords(Buffer.from(withdrawLink, "utf8")), 1023)
		.toUpperCase();

	if (!claim) {
		return null;
	}

	return (
		<>
			{claim.status === "PAID" && (
				<>
					<div className="mb-4">
						<div className="flex items-center">
							<Layers className="text-orange mr-2" />
							<p className="text-2xl font-bold">Claim your sats</p>
						</div>

						<p className="text-white-muted">Scan this QR code with your Lightning wallet</p>
					</div>

					<PaymentInfo header="Withdraw request" payload={withdrawLinkLnurl} />

					<p className="my-4 text-center text-sm">
						You can claim{" "}
						<span className="font-bold">{formatNumber(claim.receiverSatsAmount)} sats</span>.{" "}
						{usdExchangeRate && (
							<>
								Currently valued at{" "}
								<span className="font-bold">
									{formatCurrency(getBitcoinFiatValue(claim.receiverSatsAmount, usdExchangeRate))}
								</span>
								.
							</>
						)}
					</p>

					<PaymentWait text="Waiting to be claimed.." />
				</>
			)}

			{claim.status === "CLAIMED" && (
				<div>
					<SuccessIcon />

					<p className="mb-2 text-center text-2xl font-bold">Sats claimed successfully!</p>

					<p className="text-white-muted text-center text-lg">
						All {formatNumber(claim.receiverSatsAmount)} sats were claimed.
					</p>
				</div>
			)}

			{claim.status === "AWAITING_PAYMENT" && (
				<div>
					<WaitIcon />

					<p className="mb-2 text-center text-2xl font-bold">Awaiting payment..</p>

					<p className="text-white-muted text-center text-lg">
						This claim hasn't been paid for yet.
					</p>
				</div>
			)}
		</>
	);
};
