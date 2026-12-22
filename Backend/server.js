import {serveDir} from "jsr:@std/http/file-server";

import { Register } from "./Classes/Register.js";

import pg from "npm:pg@8";
import * as bcrypt from "jsr:@felix/bcrypt";

const pool = new pg.Pool({
    host: Deno.env.get("locationHOST"),
    port: Number(Deno.env.get("locationPORT")),
    database: "aq6656",
    user: Deno.env.get("adminUsername"),
    password: Deno.env.get("adminPassKey"),
    max: 10,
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
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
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
                'SELECT first_name, last_name, passKey FROM "OnlineStore"."Person" WHERE e_mail = $1', [data.e_mail]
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
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }
        try {
            const data = await request.json();
            let userObject;
            try {
                userObject = new Register(data.first_name, data.last_name, data.e_mail, data.address, data.city, data.country, data.phoneNumber, data.passKey, data.confirmPassKey)
            } catch (err) {
                return new Response(JSON.stringify({ error: err.message }), { status: 400, headers: headersCORS });
            }

            const results = await pool.query('SELECT e_mail FROM "OnlineStore"."Person" WHERE e_mail = $1', [userObject.e_mail])

            if (results.rows.length >= 1) {
                return new Response(JSON.stringify({error: "Account with email already in use"}), { status: 400, headers: headersCORS})
            } else {
                const hashedPasskey = await bcrypt.hash(userObject.passKey)
                await pool.query('INSERT INTO "OnlineStore"."Person" (first_name, last_name, e_mail, address, city, country, phoneNumber, passKey)VALUES ($1, $2, $3, $4, $5, $6, $7, $8)', [userObject.first_name, userObject.last_name, userObject.e_mail, userObject.address, userObject.city, userObject.country, userObject.phoneNumber, hashedPasskey]);
                return new Response(JSON.stringify({firstName: userObject.first_name, lastName: userObject.last_name}), {status: 200, headers: headersCORS});
            }
        } catch (err) {
            console.log(err, "Register error");
            return new Response(JSON.stringify({error: "Server error register"}), {status: 500, headers: headersCORS});
        }

    }

    return serveDir(request, { fsRoot: "../Frontend" })
});
