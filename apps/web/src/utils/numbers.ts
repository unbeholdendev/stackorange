const locale = typeof navigator === "undefined" ? "en-US" : navigator.language;

const numberFormatter = new Intl.NumberFormat(locale);

const currencyFormatter = new Intl.NumberFormat(locale, {
	style: "currency",
	currency: "usd",
	maximumFractionDigits: 2,
});

export const formatNumber = (number: number) => numberFormatter.format(number);
export const formatCurrency = (number: number) => currencyFormatter.format(number);
export const formatSats = (sats: number) => `${formatNumber(sats)} sat${sats === 1 ? "" : "s"}`;
