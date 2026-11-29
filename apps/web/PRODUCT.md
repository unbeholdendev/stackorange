# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, equal weight:

- **Sender**: someone who already holds bitcoin and wants a friend or relative to try it. Visits `/`, enters the friend's email, an optional name and message, picks an amount, pays a Lightning invoice. Returns to `/history` to see which gifts were claimed.
- **Receiver**: a person who has never held bitcoin ("nocoiner"). Arrives from an email link at `/claim?id=…`, usually on a phone, and must install a Lightning wallet and withdraw the sats.

## Product Purpose

Let a bitcoiner gift sats by email so the receiver learns by holding some. Success is the receiver claiming the sats into their own wallet.

## Positioning

The gift is the lesson: the receiver is handed real sats from someone they know, rather than an explainer.

## Operating Context

- Sender pays a Lightning invoice from their own wallet, often a second device scanning a QR, or a tap on mobile.
- Receiver withdraws via LNURL-withdraw (QR or `lightning:` link) from a wallet app installed on the spot.
- Claim status (awaiting payment, paid, claimed) updates live from the server.
- The sender's history lives in their browser's localStorage, not an account.
- The sender can reclaim unclaimed sats with the same claim link.

## Capabilities and Constraints

- Channel: email only. SMS is not built.
- Amount presets 5,000 / 10,000 / 21,000 / 50,000 / 100,000 sats; custom amount allowed.
- Optional "project support" sats on top; a routing fee percentage applies (`@repo/shared`).
- Fiat estimate from a live BTC/USD rate.
- Stack: Astro 7 with React islands, Tailwind v4, served by the Hono server in `apps/server`.
- Flows may be restructured (wallet recommendation, deep links, sender's live status view).

## Brand Commitments

- Name: Stack Orange. The look, logo, palette and tagline may all be replaced.
- Visual standard: the category convention, done well, held to Strike, Cash App and Wise. No themed or novelty world.
- Receiver voice: a gift from a friend first. Show who sent it and their message; explain Bitcoin only after the sats are held. Avoid in-group slang and investment pitches before the claim.

## Evidence on Hand

- Wallet recommendations and learning links in `src/pages/claim.astro`.
- No testimonials, user counts or press. Do not invent any.

## Product Principles

1. The receiver's first screen is about the person who sent the gift.
2. One clear action per screen; education comes after the claim.
3. Every money step states its status: amount, fees, fiat, expiry, paid, claimed.
4. Plain words for the receiver; Bitcoin vocabulary is fine for the sender.
