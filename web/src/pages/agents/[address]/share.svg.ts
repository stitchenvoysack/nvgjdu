// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { APIRoute } from "astro";
import { agentImage } from "../../../lib/share/agents";

export const prerender = false;

/** The agent's share image as SVG (lib/share/agents). */
export const GET: APIRoute = (context) => agentImage(context);
