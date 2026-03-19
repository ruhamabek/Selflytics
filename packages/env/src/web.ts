import { createEnv } from "@t3-oss/env-core";

export const env = createEnv({
	clientPrefix: "VITE_",
	client: {},
	// biome-ignore lint/suspicious/noExplicitAny: Vite env needs any to access
	runtimeEnv: (import.meta as any).env,
	emptyStringAsUndefined: true,
});
