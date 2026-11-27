import { type Context, Hono } from "hono";
import { getConnInfo, serveStatic } from "hono/bun";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { rateLimiter } from "hono-rate-limiter";
import { claims } from "./claims";
import { umami } from "./umami";
import { webhook } from "./webhook";
import { withdraw } from "./withdraw";

const isProd = process.env.NODE_ENV === "production";

const app = new Hono();

// Behind one proxy, which appends the real client last.
const clientIp = (c: Context) =>
	c.req.header("x-forwarded-for")?.split(",").at(-1)?.trim() || getConnInfo(c).remote.address || "";

app.route("/api/webhooks/lnurl", webhook);

app.use(
	secureHeaders({
		contentSecurityPolicy: {
			defaultSrc: ["'self'"],
			baseUri: ["'self'"],
			fontSrc: ["'self'", "https:", "data:"],
			formAction: ["'self'"],
			frameAncestors: ["'self'"],
			imgSrc: ["'self'", "data:"],
			objectSrc: ["'none'"],
			scriptSrcAttr: ["'none'"],
			styleSrc: ["'self'", "https:", "'unsafe-inline'"],
			upgradeInsecureRequests: [],
			scriptSrc: isProd
				? ["'self'", "'unsafe-inline'"] // astro needs 'unsafe-inline'
				: ["'self'", "'unsafe-eval'", "'unsafe-inline'"],
			connectSrc: ["'self'", "https://api.coingecko.com"],
		},
	}),
);

if (!isProd) {
	app.use(cors());
}

if (isProd) {
	app.use(rateLimiter({ windowMs: 5 * 60 * 1000, limit: 100, keyGenerator: clientIp }));
}

app.route("/api/withdraw", withdraw);

app.route("/api/claims", claims);
app.all("/api/*", (c) => c.json({ error: "Not found" }, 404));

// A catch-all would publish Umami's login route on this domain.
// A catch-all would publish Umami's login route on this domain.
app.on(["GET", "POST"], "/u/:path{script\\.js|api/send}", (c) =>
	umami(c.req.raw, c.req.param("path"), clientIp(c)),
);

app.use(serveStatic({ root: "../web/dist" }));
app.notFound((c) => c.body(null, 404));

// createClaim waits on two upstream requests of up to 10 seconds each.
Bun.serve({ port: 3000, fetch: app.fetch, idleTimeout: 30 });

console.log("Server running on http://localhost:3000");
