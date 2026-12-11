import type { APIRoute } from "astro";

import interCss from "@fontsource-variable/inter/wght.css?inline";

import siteCss from "@/styles/globals.css?inline";

export const GET: APIRoute = () =>
  new Response([interCss, siteCss].join("\n"), {
    headers: { "Content-Type": "text/css; charset=utf-8" },
  });
