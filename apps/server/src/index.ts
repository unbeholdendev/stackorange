import { createExpressMiddleware } from "@trpc/server/adapters/express";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { createContext } from "./trpc";
import { appRouter } from "./trpcRouters";
import { router as webhookRouter } from "./webhookRouter";
import { router as withdrawRouter } from "./withdrawRouter";

(async () => {
	const isProd = process.env.NODE_ENV === "production";

	const app = express();

	app.set("trust proxy", 1);

	app.use("/api/webhooks/lnurl", webhookRouter);

	app.use(express.json());

	app.use(
		helmet({
			contentSecurityPolicy: {
				directives: {
					scriptSrc: isProd
						? ["'self'", "'unsafe-inline'"] // astro needs 'unsafe-inline'
						: ["'self'", "'unsafe-eval'", "'unsafe-inline'"],
					connectSrc: ["'self'", "https://api.coingecko.com"],
				},
			},
		}),
	);

	if (!isProd) {
		app.use(cors());
	}

	if (isProd) {
		app.use(
			rateLimit({
				windowMs: 5 * 60 * 1000,
				limit: 100,
			}),
		);
	}

	app.use("/api/withdraw", withdrawRouter);

	app.use(
		"/api",
		createExpressMiddleware({
			router: appRouter,
			createContext,
			allowBatching: false,
		}),
	);

	if (isProd) {
		const { handler: webHandler } = await import(
			// @ts-expect-error
			"../../web/dist/server/entry.mjs"
		);

		app.use("/", express.static("../web/dist/client/"));
		app.use(webHandler);
	}

	app.listen(3000, () => {
		console.log("Server running on http://localhost:3000");
	});
})();
