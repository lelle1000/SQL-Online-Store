import {serveDir} from "jsr:@std/http/file-server";

import pg from "npm:pg"

const pool = new pg.Pool({
    max: 10,
    host: Deno.env.get("locationHOST"),
    port: Number(Deno.env.get("locationPORT")),
    database: "aq6656",
    user: Deno.env.get("adminUsername"),
    password: Deno.env.get("adminPassKey"),
})

Deno.serve(async function handler (request) {

    const url = new URL(request.url);

    const headersCORS = new Headers()
    headersCORS.set("Access-Control-Allow-Origin", "*");
    headersCORS.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    headersCORS.set("Access-Control-Allow-Headers", "Content-Type");
    if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: headersCORS })
    }

    if (url.pathname == "/homepage/login") {
        const contentType = request.headers.get("Content-Type");
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        } 
        try {
            const data = await request.json();

            if (typeof data.e_mail !== "string" || typeof data.password !== "string") {
                return new Response(JSON.stringify({ error: "Inputdata is not valid"}), { status: 402, headers: headersCORS})
            }

            const results = await pool.query(
                "SELECT first_name, last_name FROM Person WHERE e_mail = $1 AND password = $2", [data.e_mail, data.password]
            );

            if (results.rows.length === 0) {
                return new Response(JSON.stringify({ error: "No user with this login information"}), { status: 401, headers: headersCORS})
            } else {
                const person = results.rows[0];
                return new Response(JSON.stringify({
                    first_name: person.first_name,
                    last_name: person.last_name,
                }), {status: 200, headers: headersCORS})
            }

        } catch (err) {
            console.log(err, "Log in error")
            return new Response(JSON.stringify({error: "Server error"}), {status: 500, headers: headersCORS})
        }
    }

        return serveDir(request, {fsRoot: "public"})
});