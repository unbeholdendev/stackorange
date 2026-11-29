import { getBitcoinExchangeRate } from "@repo/shared";
import { useQuery } from "@tanstack/react-query";
import { getBitcoinFiatValue } from "../utils/getBitcoinFiatValue";
import { formatCurrency } from "../utils/numbers";

export const useFiatValue = () => {
	const { data: rate } = useQuery({
		queryKey: ["usd-rate"],
		queryFn: getBitcoinExchangeRate,
		staleTime: 60_000,
	});

	return (sats: number) =>
		rate && sats > 0 ? `≈ ${formatCurrency(getBitcoinFiatValue(sats, rate))}` : null;
};
