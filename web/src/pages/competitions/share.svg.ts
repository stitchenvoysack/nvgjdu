// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { APIRoute } from "astro";
import { competitionsImage } from "../../lib/share/competitions";

export const prerender = false;

/** The share image of the competitions as SVG (lib/share/competitions). */
export const GET: APIRoute = (context) => competitionsImage(context);
