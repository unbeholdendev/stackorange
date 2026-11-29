import { Check } from "lucide-react";

type Props = { label: string; done?: boolean };

export const Status = ({ label, done = false }: Props) => (
	<p
		role="status"
		className={`flex items-center justify-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-bold ${
			done ? "bg-green-soft text-green" : "bg-surface text-ink-muted"
		}`}
	>
		{done ? (
			<Check size={16} strokeWidth={3} aria-hidden />
		) : (
			<span className="relative flex size-2.5" aria-hidden>
				<span className="bg-orange absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
				<span className="bg-orange relative inline-flex size-2.5 rounded-full" />
			</span>
		)}
		{label}
	</p>
);
