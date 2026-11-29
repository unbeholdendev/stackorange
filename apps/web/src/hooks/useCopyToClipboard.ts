import { useEffect, useState } from "react";

export const useCopyToClipboard = (payload: string) => {
	const [isCopied, setIsCopied] = useState(false);

	useEffect(() => {
		if (!isCopied) return;

		const timer = setTimeout(() => setIsCopied(false), 3000);

		return () => clearTimeout(timer);
	}, [isCopied]);

	const copy = () => navigator.clipboard.writeText(payload).then(() => setIsCopied(true));

	return { isCopied, copy };
};
