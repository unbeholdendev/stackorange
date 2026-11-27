import { QueryClient, queryOptions } from "@tanstack/react-query";
import { useEffect, useEffectEvent } from "react";
import type { ClaimInput } from "../../server/src/claims";
import { API_URL } from "./constants";
import type { Claim } from "./types";

export const queryClient = new QueryClient();

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
	const res = await fetch(`${API_URL}/api${path}`, init);

	if (!res.ok) throw new Error(`Request failed (${res.status})`);

	return res.json();
};

export const claimsQuery = (ids: string[]) =>
	queryOptions({
		queryKey: ["claims", ids],
		queryFn: () => request<Claim[]>(`/claims?${new URLSearchParams(ids.map((id) => ["id", id]))}`),
	});

export const createClaim = (input: ClaimInput) =>
	request<Claim | null>("/claims", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(input),
	});

export const usePaymentUpdate = (id: string | undefined, onUpdate: () => void) => {
	const update = useEffectEvent(onUpdate);

	useEffect(() => {
		if (!id) return;

		const events = new EventSource(`${API_URL}/api/claims/${id}/events`);
		events.onmessage = () => update();

		return () => events.close();
	}, [id]);
};
