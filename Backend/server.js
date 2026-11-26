import {serveFile, serveDir} from "jsr:@std/http/file-server;

import postgres from "npm:postgres";

const sql = postgres(Deno.env.get("DATABASE_URL"));

Deno serve(async function handler (request) {

    const url = new URL(request.url);

    const headersCORS = new Headers()
    headersCORS.set("Access-Control-Allow-Origin", "*");
    headersCORS.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    headersCORS.set("Access-Control-Allow-Headers", "Content-Type");
    if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: headersCORS })
    }

    
    
});