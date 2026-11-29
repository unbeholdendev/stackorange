import { Check, Copy, Smartphone } from "lucide-react";
import qrcode from "qrcode";
import { useEffect, useRef } from "react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { Button, buttonVariants } from "./ui/Button";

type Props = {
	payload: string;
	actionLabel: string;
	qrLabel: string;
};

export const LightningRequest = ({ payload, actionLabel, qrLabel }: Props) => {
	const canvas = useRef<HTMLCanvasElement>(null);
	const { isCopied, copy } = useCopyToClipboard(payload);
	const href = `lightning:${payload}`;

	useEffect(() => {
		if (canvas.current) {
			qrcode.toCanvas(canvas.current, href.toUpperCase(), {
				width: 232,
				margin: 0,
				color: { dark: "#14110f", light: "#ffffff" },
			});
		}
	}, [href]);

	return (
		<div className="flex flex-col gap-3">
			<a href={href} className={`${buttonVariants.primary} w-full text-lg`}>
				<Smartphone size={20} aria-hidden />
				{actionLabel}
			</a>

			<div className="rounded-panel border-line flex flex-col items-center gap-4 border p-6">
				<p className="text-ink-muted text-center text-sm">{qrLabel}</p>
				<canvas ref={canvas} role="img" aria-label="QR code" className="size-[232px]" />
				<Button variant="ghost" onClick={copy} className="min-h-10 text-sm">
					{isCopied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
					<span aria-live="polite">{isCopied ? "Copied" : "Copy code"}</span>
				</Button>
			</div>
		</div>
	);
};
