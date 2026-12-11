import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import worker from "../src/index.ts";

const env = {
  GITHUB_CLIENT_ID: "test-client-id",
  GITHUB_CLIENT_SECRET: "test-client-secret",
  ALLOWED_ORIGINS:
    "https://arrowheadresearch.org, https://*.arrowhead-site-7zd.pages.dev",
};
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const get = (path: string, headers: HeadersInit = {}) =>
  worker.fetch(
    new Request(`https://cms-oauth.example.workers.dev${path}`, { headers }),
    env,
  );

async function startAndGetState(query = "?provider=github&scope=public_repo") {
  const response = await get(`/auth${query}`);
  const location = new URL(response.headers.get("Location")!);
  const cookie = response.headers.get("Set-Cookie")!.split(";")[0];
  return {
    response,
    location,
    cookie,
    state: location.searchParams.get("state"),
  };
}

test("/auth redirects to GitHub with the callback URL, scope, and a state cookie", async () => {
  const { response, location, cookie, state } = await startAndGetState();
  assert.equal(response.status, 302);
  assert.equal(
    location.origin + location.pathname,
    "https://github.com/login/oauth/authorize",
  );
  assert.equal(location.searchParams.get("client_id"), "test-client-id");
  assert.equal(
    location.searchParams.get("redirect_uri"),
    "https://cms-oauth.example.workers.dev/callback",
  );
  assert.equal(location.searchParams.get("scope"), "public_repo");
  assert.ok(state);
  assert.match(state, /^[0-9a-f]{32}$/);
  assert.equal(cookie, `decap_oauth_state=${state}`);
});

test("/auth falls back to public_repo for an unknown scope", async () => {
  const { location } = await startAndGetState(
    "?provider=github&scope=admin:org",
  );
  assert.equal(location.searchParams.get("scope"), "public_repo");
});

test("/auth rejects other providers", async () => {
  const response = await get("/auth?provider=gitlab");
  assert.equal(response.status, 400);
});

test("/callback with a matching state exchanges the code and posts the token to allowed origins only", async () => {
  const { cookie, state } = await startAndGetState();
  let sent: { url: RequestInfo | URL; body: unknown } | undefined;
  globalThis.fetch = async (url, init) => {
    sent = { url, body: JSON.parse(String(init?.body)) };
    return new Response(JSON.stringify({ access_token: "gho_test" }), {
      headers: { "Content-Type": "application/json" },
    });
  };

  const response = await get(`/callback?code=abc&state=${state}`, {
    Cookie: cookie,
  });
  const html = await response.text();

  assert.equal(sent?.url, "https://github.com/login/oauth/access_token");
  assert.deepEqual(sent?.body, {
    client_id: "test-client-id",
    client_secret: "test-client-secret",
    code: "abc",
    redirect_uri: "https://cms-oauth.example.workers.dev/callback",
  });
  assert.ok(
    html.includes(
      'authorization:github:success:{\\"token\\":\\"gho_test\\",\\"provider\\":\\"github\\"}',
    ),
  );
  assert.ok(
    html.includes(
      '["https://arrowheadresearch.org","https://*.arrowhead-site-7zd.pages.dev"]',
    ),
  );
  assert.ok(!html.includes("test-client-secret"));
  assert.equal(response.headers.get("Cache-Control"), "no-store");

  const messages: { message: string; origin: string }[] = [];
  const opener = {
    postMessage: (message: string, origin: string) =>
      messages.push({ message, origin }),
  };
  let receive:
    | ((event: { source: object; origin: string; data: string }) => void)
    | undefined;
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script);
  runInNewContext(script, {
    window: {
      opener,
      addEventListener: (_type: string, handler: typeof receive) => {
        receive = handler;
      },
      removeEventListener: () => {},
    },
  });
  assert.ok(receive);
  for (const origin of [
    "https://arrowhead-site-7zd.pages.dev",
    "https://branch.arrowhead-site-7zd.pages.dev.example.org",
    "https://nested.branch.arrowhead-site-7zd.pages.dev",
    "http://branch.arrowhead-site-7zd.pages.dev",
  ]) {
    receive({ source: opener, origin, data: "authorizing:github" });
  }
  const preview = "https://branch.arrowhead-site-7zd.pages.dev";
  receive({ source: {}, origin: preview, data: "authorizing:github" });
  assert.deepEqual(messages, [{ message: "authorizing:github", origin: "*" }]);
  receive({ source: opener, origin: preview, data: "authorizing:github" });
  assert.equal(messages[1]?.origin, preview);
  assert.match(messages[1]?.message ?? "", /authorization:github:success:/);
});

test("/callback without the state cookie returns an error and never calls GitHub", async () => {
  const { state } = await startAndGetState();
  globalThis.fetch = async () => assert.fail("fetch should not run");
  const html = await (await get(`/callback?code=abc&state=${state}`)).text();
  assert.ok(html.includes("authorization:github:error:"));
  assert.ok(html.includes("state did not match"));
});

test("/callback reports a GitHub error without a token", async () => {
  const { cookie, state } = await startAndGetState();
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        error: "bad_verification_code",
        error_description: "The code passed is incorrect or expired.",
      }),
    );
  const html = await (
    await get(`/callback?code=old&state=${state}`, { Cookie: cookie })
  ).text();
  assert.ok(html.includes("authorization:github:error:"));
  assert.ok(html.includes("incorrect or expired"));
});

test("a message cannot close the callback script tag", async () => {
  const { cookie, state } = await startAndGetState();
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({ error: "</script><script>alert(1)</script>" }),
    );
  const html = await (
    await get(`/callback?code=x&state=${state}`, { Cookie: cookie })
  ).text();
  assert.equal(html.match(/<\/script>/g)?.length, 1);
});

test("other paths and methods are rejected", async () => {
  assert.equal((await get("/")).status, 404);
  const post = await worker.fetch(
    new Request("https://cms-oauth.example.workers.dev/auth", {
      method: "POST",
    }),
    env,
  );
  assert.equal(post.status, 405);
});
