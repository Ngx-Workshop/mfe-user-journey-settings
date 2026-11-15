import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const exec = promisify(execFile);
const runner = fileURLToPath(new URL("../../scripts/dev-bundle.mjs", import.meta.url));

test("requires npm execution after resolving runner imports", async () => {
    const env = { ...process.env };
    delete env.npm_execpath;
    await assert.rejects(exec(process.execPath, [runner], { env, timeout: 5000 }), (error) => {
        assert.equal(error.code, 1);
        assert.match(error.stderr, /Start this runner with npm run dev:bundle\./);
        assert.doesNotMatch(error.stderr, /ERR_MODULE_NOT_FOUND/);
        return true;
    });
});

test("starts npm scripts and preserves a child failure exit code", async () => {
    const directory = await mkdtemp(join(tmpdir(), "dev-bundle-test-"));
    try {
        const npm = join(directory, "npm.mjs");
        await writeFile(npm, `
            const script = process.argv[3];
            if (script === "watch") {
                console.log("watch started");
                process.exit(7);
            } else if (script === "serve:bundle") {
                setInterval(() => {}, 1000);
            } else {
                process.exit(8);
            }
        `);
        await assert.rejects(exec(process.execPath, [runner], {
            env: { ...process.env, npm_execpath: npm },
            timeout: 5000,
        }), (error) => {
            assert.equal(error.code, 7);
            assert.match(error.stdout, /watch started/);
            assert.equal(error.stderr, "");
            return true;
        });
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
});
