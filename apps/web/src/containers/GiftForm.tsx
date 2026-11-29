import { getRoutingFee, ROUTING_FEE_PERCENT } from "@repo/shared";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createClaim } from "../api";
import { Button } from "../components/ui/Button";
import { Input, Textarea } from "../components/ui/Input";
import { useFiatValue } from "../hooks/useFiatValue";
import type { Claim } from "../types";
import { formatNumber, formatSats } from "../utils/numbers";

type FormValues = {
	receiverSatsAmount: number;
	platformSatsAmount: number;
	sender: string;
	receiver: string;
	message: string;
};

const PRESETS = [5000, 10000, 21000, 50000, 100000];

type Props = { onCreated: (claim: Claim) => void };

export const GiftForm = ({ onCreated }: Props) => {
	const [step, setStep] = useState<1 | 2>(1);
	const [showTip, setShowTip] = useState(false);
	const fiat = useFiatValue();

	const {
		register,
		setValue,
		watch,
		trigger,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValues>({
		defaultValues: { receiverSatsAmount: 21000 },
		mode: "onTouched",
	});

	const mutation = useMutation({
		mutationFn: createClaim,
		onSuccess: (claim) => claim && onCreated(claim),
	});

	const amount = watch("receiverSatsAmount") || 0;
	const tip = watch("platformSatsAmount") || 0;
	const routingFee = getRoutingFee(amount);
	const total = amount + tip + routingFee;

	const submit = handleSubmit((values) =>
		mutation.mutate({
			...values,
			channel: "EMAIL",
			platformSatsAmount: values.platformSatsAmount || null,
		}),
	);

	const onSubmit = async (event: React.SyntheticEvent) => {
		event.preventDefault();

		if (step === 1) {
			if (await trigger(["receiverSatsAmount", "platformSatsAmount"])) setStep(2);
			return;
		}

		submit();
	};

	const amountError = errors.receiverSatsAmount?.message;
	const failed = mutation.isError || (mutation.isSuccess && !mutation.data);

	return (
		<form onSubmit={onSubmit} noValidate className="flex flex-col">
			<div className="mb-6 flex items-center justify-between gap-4">
				<p className="text-ink-muted text-sm font-bold">Step {step} of 2</p>
				<div className="flex gap-1.5" aria-hidden>
					<span className="bg-ink h-1.5 w-8 rounded-full" />
					<span
						className={`h-1.5 w-8 rounded-full transition-colors ${step === 2 ? "bg-ink" : "bg-line"}`}
					/>
				</div>
			</div>

			<AnimatePresence mode="wait" initial={false}>
				{step === 1 ? (
					<motion.div
						key="amount"
						initial={{ opacity: 0, x: -12 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -12 }}
						transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
						className="flex flex-col gap-6"
					>
						<div>
							<label htmlFor="receiverSatsAmount" className="font-bold">
								How many sats?
							</label>

							<div className="border-line focus-within:border-ink mt-2 flex items-baseline gap-3 border-b-2 pb-2">
								<input
									{...register("receiverSatsAmount", {
										valueAsNumber: true,
										required: "Enter an amount",
										min: { value: 1, message: "Send at least 1 sat" },
									})}
									id="receiverSatsAmount"
									type="number"
									inputMode="numeric"
									min={1}
									aria-invalid={!!amountError}
									aria-describedby="amount-fiat"
									className="tabular w-full min-w-0 bg-transparent text-5xl font-bold tracking-tight focus:outline-none sm:text-6xl"
								/>
								<span className="text-ink-muted text-2xl font-bold">sats</span>
							</div>

							<p id="amount-fiat" className="text-ink-muted mt-2 min-h-6">
								{amountError ? <span className="text-red">{amountError}</span> : fiat(amount)}
							</p>
						</div>

						<fieldset>
							<legend className="sr-only">Quick amounts</legend>
							<div className="grid grid-cols-5 gap-1.5">
								{PRESETS.map((preset) => (
									<button
										key={preset}
										type="button"
										aria-pressed={amount === preset}
										onClick={() => setValue("receiverSatsAmount", preset, { shouldValidate: true })}
										className="tabular border-line hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ground min-h-11 cursor-pointer rounded-full border text-sm font-bold transition-colors"
									>
										{formatNumber(preset)}
									</button>
								))}
							</div>
						</fieldset>

						{showTip ? (
							<Input
								{...register("platformSatsAmount", {
									valueAsNumber: true,
									min: { value: 0, message: "A tip can't be negative" },
								})}
								id="platformSatsAmount"
								label="Tip for Stack Orange (optional)"
								hint="Covers server costs and keeps the project going. Thank you."
								type="number"
								inputMode="numeric"
								min={0}
								autoFocus
								error={errors.platformSatsAmount?.message}
							/>
						) : (
							<button
								type="button"
								onClick={() => setShowTip(true)}
								className="text-ink-muted decoration-line hover:text-ink hover:decoration-ink cursor-pointer self-start font-bold underline underline-offset-4"
							>
								Add a tip for Stack Orange
							</button>
						)}

						<Total total={total} routingFee={routingFee} fiat={fiat(total)} />

						<Button type="submit" className="w-full text-lg">
							Continue
						</Button>
					</motion.div>
				) : (
					<motion.div
						key="recipient"
						initial={{ opacity: 0, x: 12 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: 12 }}
						transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
						className="flex flex-col gap-5"
					>
						<button
							type="button"
							onClick={() => setStep(1)}
							className="bg-surface hover:bg-surface-strong flex cursor-pointer items-center gap-2 self-start rounded-full py-2 pr-4 pl-3 font-bold transition-colors"
						>
							<ArrowLeft size={18} aria-hidden />
							<span className="tabular">{formatSats(amount)}</span>
							<span className="sr-only">, change amount</span>
						</button>

						<Input
							{...register("receiver", {
								required: "Enter your friend's email",
								pattern: {
									value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
									message: "That doesn't look like an email address",
								},
							})}
							id="receiver"
							label="Friend's email"
							hint="We'll email them your note and a link to claim the sats."
							type="email"
							autoComplete="off"
							autoFocus
							error={errors.receiver?.message}
						/>

						<Input
							{...register("sender", {
								maxLength: { value: 50, message: "Keep it under 50 characters" },
							})}
							id="sender"
							label="Your name"
							hint="So they know who it's from."
							autoComplete="given-name"
							error={errors.sender?.message}
						/>

						<Textarea
							{...register("message", {
								maxLength: { value: 500, message: "Keep it under 500 characters" },
							})}
							id="message"
							label="A note for them (optional)"
							rows={3}
							error={errors.message?.message}
						/>

						<Total total={total} routingFee={routingFee} fiat={fiat(total)} />

						{failed && (
							<p role="alert" className="rounded-control bg-red-soft text-red px-4 py-3 text-sm">
								We couldn't create the invoice. Check your connection and try again.
							</p>
						)}

						<Button type="submit" className="w-full text-lg" disabled={mutation.isPending}>
							{mutation.isPending ? (
								<>
									<LoaderCircle size={20} className="animate-spin" aria-hidden />
									Creating invoice…
								</>
							) : (
								"Create invoice"
							)}
						</Button>
					</motion.div>
				)}
			</AnimatePresence>
		</form>
	);
};

const Total = ({
	total,
	routingFee,
	fiat,
}: {
	total: number;
	routingFee: number;
	fiat: string | null;
}) => (
	<div className="border-line flex items-start justify-between gap-4 border-t pt-4">
		<div>
			<p className="font-bold">You pay</p>
			{routingFee > 0 && (
				<p className="text-ink-muted text-sm">
					Includes {formatSats(routingFee)} network fee ({ROUTING_FEE_PERCENT}%)
				</p>
			)}
		</div>
		<div className="text-right">
			<p className="tabular font-bold">{formatSats(total)}</p>
			{fiat && <p className="text-ink-muted text-sm">{fiat}</p>}
		</div>
	</div>
);
