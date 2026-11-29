// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { APIRoute } from "astro";
import skill from "../content/skill.md?raw";

export const GET: APIRoute = () => new Response(skill);
