import {serveDir} from "jsr:@std/http/file-server";

import pg from "npm:pg"
import * as bcrypt from "jsr:@felix/bcrypt";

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

            if (typeof data.e_mail !== "string" || typeof data.passKey !== "string") {
                return new Response(JSON.stringify({ error: "Inputdata is not valid"}), { status: 400, headers: headersCORS})
            }
            
            const results = await pool.query(
                "SELECT first_name, last_name, passKey FROM Person WHERE e_mail = $1", [data.e_mail]
            );
        
            if (results.rows.length === 0 || !(await bcrypt.verify(data.passKey, results.rows[0].passkey))) {
                return new Response(JSON.stringify({ error: "No user with this login information"}), { status: 401, headers: headersCORS})
            } else {
                const person = results.rows[0];
                return new Response(JSON.stringify({
                    first_name: person.first_name,
                    last_name: person.last_name,
                }), {status: 200, headers: headersCORS})
            }

        } catch (err) {
            console.log(err, "Login error")
            return new Response(JSON.stringify({error: "Server error login"}), {status: 500, headers: headersCORS})
        }
    }
    
    if (url.pathname === "/homepage/register") {
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }
        try {
            const data = await request.json();
            const hashedPasskey = await bcrypt.hash(data.passKey)
            const results = await pool.query("SELECT e_mail FROM Person WHERE e_mail = $1", [data.e_mail])

            if (results.rows.length >= 1) {
                return new Response(JSON.stringify({error: "Account with email already in use"}), { status: 400, headers: headersCORS})
            } else {
                await pool.query("INSERT INTO Person (first_name, last_name, e_mail, passKey)VALUES ($1, $2, $3, $4)", [data.first_name, data.last_name, data.e_mail, hashedPasskey]);
                return new Response(JSON.stringify({firstName: data.first_name, lastName: data.last_name}), {status: 200, headers: headersCORS});
            }
        } catch (err) {
            console.log(err, "Register error");
            return new Response(JSON.stringify({error: "Server error register"}), {status: 500, headers: headersCORS});
        }

    }
        return serveDir(request, { fsRoot: "../Frontend" })
});
