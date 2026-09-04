import { access, cp, mkdir, rm } from "node:fs/promises";

const source = ".output/public";
const destination = "dist/client";

try {
	await access(source);
	await rm(destination, { recursive: true, force: true });
	await mkdir(destination, { recursive: true });
	await cp(source, destination, { recursive: true });
} catch {
	// Vite writes directly to dist/client when Nitro is disabled.
}

await access(`${destination}/index.html`);

console.log(`Static deployment files copied to ${destination}`);
