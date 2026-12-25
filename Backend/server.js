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

    if (url.pathname === "/homepage/login") {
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
                'SELECT first_name, last_name, passKey, adminKey FROM "OnlineStore"."Person" WHERE e_mail = $1', [data.e_mail]
            );
        
            if (results.rows.length === 0 || !(await bcrypt.verify(data.passKey, results.rows[0].passkey))) {
                return new Response(JSON.stringify({ error: "No user with this login information"}), { status: 401, headers: headersCORS})
            } else {
                const person = results.rows[0];
                return new Response(JSON.stringify({
                    first_name: person.first_name,
                    last_name: person.last_name,
                    adminKey: person.adminkey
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
                return new Response(JSON.stringify({first_name: userObject.first_name, last_name: userObject.last_name}), {status: 201, headers: headersCORS});
            }
        } catch (err) {
            console.log(err, "Register error");
            return new Response(JSON.stringify({error: "Server error register"}), {status: 500, headers: headersCORS});
        }

    }

    if (url.pathname === "/homepage/adminTerminal/addSupplier") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), { status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }
        try {

            const data = await request.json();
            const dataFields = [data.supplierName, data.supplierPhone, data.supplierAddress];
            if (dataFields.some(obj => typeof obj !== "string")) {
                return new Response(JSON.stringify({error: "Inputdata needs to be string format"}), {status: 400, headers: headersCORS})
            };

            if (data.supplierName.trim().lenght < 0 || data.supplierAddress.trim().lenght < 0) {
                return new Response(JSON.stringify({error: "Name or address is empty"}), {status: 400, headers: headersCORS})
            }

            if (data.supplierPhone.trim().length > 15 || data.supplierPhone.trim().length < 7 || isNaN(Number(data.supplierPhone.trim()))) {
                return new Response(JSON.stringify({error: "Phone number not valid"}), {status: 400, headers: headersCORS})
            }

            await pool.query(
                'INSERT INTO "OnlineStore"."Supplier" (supplierName, phoneNumber, address)VALUES ($1, $2, $3)', [data.supplierName, data.supplierPhone, data.supplierAddress]
            )
            return new Response(JSON.stringify({success: "Supplier added to database"}), {status: 201, headers: headersCORS})

        } catch (err) {
            console.log(err, "Add supplier error");
            return new Response(JSON.stringify({error: "Supplier add error"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/suppliers") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            const supplierResults = await pool.query(
                'SELECT supplierId, supplierName, address FROM "OnlineStore"."Supplier"'
            );

            return new Response(JSON.stringify({supplierArray: supplierResults.rows}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to retrieve suppliers");
            return new Response(JSON.stringify({error: "Server error get suppliers"}), {status: 500, headers: headersCORS})
        }

    }

    if (url.pathname === "/homepage/adminTerminal/addProduct") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), { status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        try {

            const data = await request.json()

            const dataFields = [data.productDescription, data.productSupplierSelectionId, data.productQuantity, data.productPrice]

            if (dataFields.some(value => typeof value !== "string" || value.trim().length === 0)) {
                return new Response(JSON.stringify({error: "Inputdata needs to be string format and filled in"}), {status: 400, headers: headersCORS})
            }

            if (isNaN(Number(data.productQuantity.trim())) || isNaN(Number(data.productPrice.trim()))) {
                return new Response(JSON.stringify({error: "Quantity or price does not contain only integers"}), {status: 400, headers: headersCORS})
            }

            let descriptionResults = await pool.query(
                'INSERT INTO "OnlineStore"."ProductDescription" (productName) VALUES ($1) RETURNING CODE', [data.productDescription]
            );

            let productDescriptionCode = descriptionResults.rows[0].code;

            await pool.query(
                'INSERT INTO "OnlineStore"."Product" (descriptionCode, supplierId, quantity, basePrice) VALUES ($1, $2, $3, $4)', [productDescriptionCode, data.productSupplierSelectionId, data.productQuantity, data.productPrice]
            );

            return new Response(JSON.stringify({success: "ProductDescription and product added"}), {status: 200, headers: headersCORS})
            

        } catch (err) {
            console.log(err, "Add supplier error");
            return new Response(JSON.stringify({error: "Supplier add error"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/products") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let productsResult = await pool.query(
            'SELECT p.code, d.productName, p.supplierId, s.supplierName, s.address, p.quantity FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" d ON d.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId'
            );

            return new Response(JSON.stringify({productsArray: productsResult.rows}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to retrieve products");
            return new Response(JSON.stringify({error: "Server error get products"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/homepage/adminTerminal/modifyProductQuantity") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), { status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        try {
            const data = await request.json();

            if (typeof data.newQuantity !== "string" || data.newQuantity.trim().length == 0 || isNaN(Number(data.newQuantity))) {
                return new Response(JSON.stringify({error: "Input is either empty or not a postive number"}), {status: 400, headers: headersCORS})
            }

            await pool.query(
                'UPDATE "OnlineStore"."Product" SET quantity = $1 WHERE code = $2', [Number(data.newQuantity), Number(data.productCode)]
            )

            return new Response(JSON.stringify({success: "Successfully changed quantity"}), {status: 200, headers: headersCORS})


        } catch (err) {
            console.log(err, "Modify quantity error");
            return new Response(JSON.stringify({error: "Modify quantity error"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/removeableProducts") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let productsResult = await pool.query(
            'SELECT p.code, d.productName, p.supplierId, s.supplierName, s.address, p.quantity FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" d ON d.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId WHERE NOT EXISTS (SELECT 1 FROM "OnlineStore"."Contains" c WHERE c.productCode = p.code)');

            return new Response(JSON.stringify({productsArray: productsResult.rows}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to retrieve products");
            return new Response(JSON.stringify({error: "Server error get products"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/homepage/adminTerminal/deleteProduct") {
        if (request.method !== "DELETE") {
             return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        try {
            const data = await request.json()

            await pool.query(
                'DELETE FROM "OnlineStore"."Product" WHERE code = $1', [data.currentProductCode]
            )

            return new Response(JSON.stringify({Success: "Successfully removed a product"}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to delete a product");
            return new Response(JSON.stringify({error: "Server error delete product"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/homepage/adminTerminal/searchProduct") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let searchValue = url.searchParams.get("search") === null ? "" : url.searchParams.get("search").trim();
            let productsResult = await pool.query(
                'SELECT p.code, d.productName, s.supplierName, s.address, p.quantity, p.basePrice FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" d ON d.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId WHERE p.code::text ILIKE $1 OR d.productName ILIKE $1 OR s.supplierName ILIKE $1', [`%${searchValue}%`]
            );
            return new Response(JSON.stringify({productArray: productsResult.rows}), {status: 200, headers: headersCORS})
        } catch (err) {
            console.log(err, "Failed to search for a product");
            return new Response(JSON.stringify({error: "Server error search product"}), {status: 500, headers: headersCORS})
        }

    }

    return serveDir(request, { fsRoot: "../Frontend" })
});
