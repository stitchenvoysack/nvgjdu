// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { APIRoute } from "astro";
import { moved } from "../../lib/share/serve";

export const prerender = false;

/** The share image of the markets agents hold as PNG, an address old link previews still hold: the Worker draws no PNG (lib/share/render), so it moves to the page's own link preview. */
export const GET: APIRoute = (context) => moved(context, "/og/markets.png");
