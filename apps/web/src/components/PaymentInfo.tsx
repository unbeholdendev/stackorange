import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { Qrcode } from "./Qrcode";
import { Button } from "./ui/Button";

type Props = {
	header: string;
	payload: string;
};
export const PaymentInfo = ({ header, payload }: Props) => {
	const { isCopied, handleCopyToClipboard } = useCopyToClipboard(payload);

	return (
		<>
			<div className="mb-2 flex items-center justify-between">
				<span className="font-bold">{header}</span>

				<Button variant="text" onClick={handleCopyToClipboard} disabled={isCopied}>
					{isCopied ? (
						<Check size={18} className="mt-0.5 mr-2" />
					) : (
						<Copy size={18} className="mt-0.5 mr-2" />
					)}
					<span className="text-sm font-bold">{isCopied ? "Copied!" : "Copy"}</span>
				</Button>
			</div>

			<div className="mb-4 flex justify-center">
				<Qrcode payload={`lightning:${payload}`} />
			</div>

			<div className="border-white-muted/50 bg-background text-white-muted rounded-lg border p-2 text-sm break-words">
				{payload}
			</div>
		</>
	);
};
