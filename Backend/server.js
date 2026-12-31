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
                    adminKey: person.adminkey,
                    token: data.e_mail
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

                return new Response(JSON.stringify({first_name: userObject.first_name, last_name: userObject.last_name, token: userObject.e_mail}), {status: 201, headers: headersCORS});
            }
        } catch (err) {
            console.log(err, "Register error");
            return new Response(JSON.stringify({error: "Server error register"}), {status: 500, headers: headersCORS});
        }

    }

    if (url.pathname === "/loggedIn") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        let data = await request.json()

        let userResult = await pool.query(
            'SELECT * FROM "OnlineStore"."Person" WHERE e_mail = $1', [data.userToken]
        )

        if (userResult.rows.length == 0) {
            return new Response(JSON.stringify({error: "Not logged in"}), {status: 400, headers: headersCORS})
        }

        return new Response(JSON.stringify({success: "Logged in"}), {status: 200, headers: headersCORS})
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

            if (data.supplierName.trim().length == 0 || data.supplierAddress.trim().length == 0) {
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
                'UPDATE "OnlineStore"."Product" SET quantity = quantity + $1 WHERE code = $2', [Number(data.newQuantity), Number(data.productCode)]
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
                'DELETE FROM "OnlineStore"."Covers" WHERE productCode = $1',
                [data.currentProductCode]
            );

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

    if (url.pathname === "/homepage/adminTerminal/addDiscount") {
        if (request.method !== "POST") {
             return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        try {
            let data = await request.json()

            if (typeof data.discountName !== "string" || data.discountName.trim().length <= 0) {
                return new Response(JSON.stringify({error: "Input is either empty or not a string"}), {status: 400, headers: headersCORS})
            }

            await pool.query(
                'INSERT INTO "OnlineStore"."Discount" (reason) VALUES ($1)', [data.discountName.trim()]
            );

            return new Response(JSON.stringify({success: "Successfully added a discount"}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to add Discount");
            return new Response(JSON.stringify({error: "Server error add Discount"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/discounts") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let discountResult = await pool.query(
            'SELECT * FROM "OnlineStore"."Discount"'
            );

            return new Response(JSON.stringify({discountsArray: discountResult.rows}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to retrieve discounts");
            return new Response(JSON.stringify({error: "Server error get discounts"}), {status: 500, headers: headersCORS})
        }

    }

    if (url.pathname === "/homepage/adminTerminal/applyDiscount") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        try {
            let data = await request.json()
            let singleFields = [data.discountPercentage, data.startDate, data.endDate, data.discountCode]
            let arrayField = data.codeArray;

            if (singleFields.some(obj => typeof obj !== "string" || obj.trim() === "") ) {
                return new Response(JSON.stringify({error: "Input is either empty or not a string"}), {status: 400, headers: headersCORS})
            }

            if (!Array.isArray(arrayField) || arrayField.length === 0 || arrayField.some(code => !Number.isInteger(code) || code < 1)) {
                return new Response(JSON.stringify({ error: "Select at least one valid product" }), { status: 400, headers: headersCORS });
            }

            const checkExistingDiscounts = await pool.query(
                'SELECT DISTINCT c.productCode FROM "OnlineStore"."Covers" c JOIN "OnlineStore"."DiscountUse" u ON u.discountUseId = c.discountUseId WHERE c.productCode = ANY ($1) AND u.start_date <= $3 AND u.end_date >= $2', [arrayField, data.startDate, data.endDate]
            );

            if (checkExistingDiscounts.rows.length > 0) {
                const codes = checkExistingDiscounts.rows.map(row => row.productcode).join(", ");
                return new Response(JSON.stringify({ error: `Already discounted in that period: ${codes}` }), { status: 409, headers: headersCORS });
            }

            const discountUseObj = await pool.query(
                'INSERT INTO "OnlineStore"."DiscountUse" (code, start_date, end_date, percentageOff) VALUES ($1, $2, $3, $4) RETURNING discountUseId', [data.discountCode, data.startDate, data.endDate, Number(data.discountPercentage)]
            );

            for (const productCode of arrayField) {
                await pool.query(
                    'INSERT INTO "OnlineStore"."Covers" (discountUseId, productCode) VALUES ($1, $2)', [discountUseObj.rows[0].discountuseid, productCode]
                );
            }

            return new Response(JSON.stringify({success: "Successfully applied discount"}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to apply Discount");
            return new Response(JSON.stringify({error: "Server error apply Discount"}), {status: 500, headers: headersCORS})
        }
        
    }

    if (url.pathname === "/homepage/adminTerminal/discountHistory") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {

            let data = await pool.query(
                'SELECT c.discountUseId, c.productCode, pd.productName, p.basePrice, du.start_date::text, du.end_date::text, du.percentageOff, d.reason FROM "OnlineStore"."Covers" c JOIN "OnlineStore"."Product" p ON p.code = c.productCode JOIN "OnlineStore"."ProductDescription" pd ON pd.code = p.descriptionCode JOIN "OnlineStore"."DiscountUse" du ON du.discountUseId = c.discountUseId JOIN "OnlineStore"."Discount" d ON d.code = du.code' 
            );

            if (data.rows.length === 0) {
                return new Response(JSON.stringify({error: "No discount history"}), {status: 409, headers: headersCORS})
            }

            return new Response(JSON.stringify({infoArray: data.rows}), {status: 200, headers: headersCORS})



        } catch (err) {
            console.log(err, "Failed to fetch Discount History");
            return new Response(JSON.stringify({error: "Server error Discount History"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/getStoreProducts") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let productsWithDiscount = await pool.query(
                'SELECT p.code, pd.productName, d.reason, du.percentageOff, p.quantity, p.basePrice, s.supplierName, s.address FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" pd ON pd.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId JOIN "OnlineStore"."Covers" c ON c.productCode = p.code JOIN "OnlineStore"."DiscountUse" du ON du.discountUseId = c.discountUseId JOIN "OnlineStore"."Discount" d ON d.code = du.code WHERE CURRENT_DATE BETWEEN du.start_date AND du.end_date'
            );

            let productsWithoutDiscount = await pool.query(
                'SELECT p.code, pd.productName, p.quantity, p.basePrice, s.supplierName, s.address FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" pd ON pd.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId WHERE NOT EXISTS ( SELECT 1 FROM "OnlineStore"."Covers" c JOIN "OnlineStore"."DiscountUse" du ON du.discountUseId = c.discountUseId WHERE c.productCode = p.code AND CURRENT_DATE BETWEEN du.start_date AND du.end_date)'
            );

            return new Response(JSON.stringify({discountProductArray: productsWithDiscount.rows, noDiscountProductArray: productsWithoutDiscount.rows}), {status: 200, headers: headersCORS})

        } catch (err) {
            console.log(err, "Failed to fetch Store Products");
            return new Response(JSON.stringify({error: "Server error Store Products"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/store/searchProduct") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let searchValue = url.searchParams.get("search") === null ? "" : url.searchParams.get("search").trim();

            let minPrice = url.searchParams.get("min") === null ? "" : url.searchParams.get("min").trim();

            let maxPrice = url.searchParams.get("max") === null ? "" : url.searchParams.get("max").trim();

            if (isNaN(Number(minPrice)) || isNaN(Number(maxPrice))) {
                return new Response(JSON.stringify({error: "min/max price need to be a integer"}), {status: 400, headers: headersCORS})
            }
            
            let productResult = await pool.query(
                'SELECT p.code, pd.productName, d.reason, du.percentageOff, p.quantity, p.basePrice, s.supplierName, s.address FROM "OnlineStore"."Product" p JOIN "OnlineStore"."ProductDescription" pd ON pd.code = p.descriptionCode JOIN "OnlineStore"."Supplier" s ON s.supplierId = p.supplierId LEFT JOIN ("OnlineStore"."Covers" c JOIN "OnlineStore"."DiscountUse" du ON du.discountUseId = c.discountUseId AND CURRENT_DATE BETWEEN du.start_date AND du.end_date) ON c.productCode = p.code LEFT JOIN "OnlineStore"."Discount" d ON d.code = du.code WHERE (p.code::text ILIKE $1 OR pd.productName ILIKE $1 OR s.supplierName ILIKE $1) AND p.quantity > 0', [`%${searchValue}%`]
            );

            let productsArray = productResult.rows.filter(row => {
                const percentage = row.percentageoff ?? 0;
                row.baseprice = Number((Number(row.baseprice) * (1 - percentage / 100)).toFixed(2));

                if (minPrice && row.baseprice < Number(minPrice)) return false;
                if (maxPrice && row.baseprice > Number(maxPrice)) return false;
                return true;

            })

            return new Response(JSON.stringify({productsArray: productsArray}), {status: 200, headers: headersCORS})
        } catch (err) {
            console.log(err, "Failed to search for a Store product");
            return new Response(JSON.stringify({error: "Server error search Store product"}), {status: 500, headers: headersCORS})
        }
    }

    if (url.pathname === "/store/orderProducts") {
        if (request.method !== "POST") {
            return new Response(JSON.stringify({ error: "Wrong method" }), { status: 405, headers: headersCORS });
        }
        const contentType = request.headers.get("Content-Type");
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS });
        }

        let client;
        try {
            const data = await request.json();
            const cart = data.shoppingCartArray;

            if (cart.length === 0) {
                return new Response(JSON.stringify({ error: "Shopping cart is empty" }), { status: 400, headers: headersCORS });
            }

            client = await pool.connect();
            await client.query("BEGIN");

            const order = await client.query(
                'INSERT INTO "OnlineStore"."Order" (e_mail) VALUES ($1) RETURNING orderId',
                [data.userToken]
            );
            const orderId = order.rows[0].orderid;

            for (const item of cart) {
                const code = Number(item.productCode);
                const amount = Number(item.amountChosen);

                if (!Number.isInteger(code) || !Number.isInteger(amount) || amount < 1) {
                    await client.query("ROLLBACK");
                    return new Response(JSON.stringify({ error: "Invalid cart item" }), { status: 400, headers: headersCORS });
                }

                const product = await client.query(
                    'UPDATE "OnlineStore"."Product" SET quantity = quantity - $1 WHERE code = $2 AND quantity >= $1 RETURNING basePrice',
                    [amount, code]
                );
                if (product.rowCount === 0) {
                    await client.query("ROLLBACK");
                    return new Response(JSON.stringify({ error: `Not enough stock for product ${code}` }), { status: 409, headers: headersCORS });
                }

                const found = await client.query(
                    'SELECT du.discountUseId, du.percentageOff FROM "OnlineStore"."Covers" c JOIN "OnlineStore"."DiscountUse" du ON du.discountUseId = c.discountUseId WHERE c.productCode = $1 AND CURRENT_DATE BETWEEN du.start_date AND du.end_date',
                    [code]
                );
                const discountUseId = found.rows[0]?.discountuseid ?? null;
                const percentage = found.rows[0]?.percentageoff ?? 0;
                const price = (Number(product.rows[0].baseprice) * (1 - percentage / 100)).toFixed(2);

                await client.query(
                    'INSERT INTO "OnlineStore"."Contains" (orderId, productCode, amount, price, discountPrc, discountUseId) VALUES ($1, $2, $3, $4, $5, $6)',
                    [orderId, code, amount, price, percentage, discountUseId]
                );
            }

            await client.query("COMMIT");
            return new Response(JSON.stringify({ success: "Successfully ordered products" }), { status: 200, headers: headersCORS });

        } catch (err) {
            if (client) await client.query("ROLLBACK");
            console.log(err, "Failed to order products");
            return new Response(JSON.stringify({ error: "Server error order product" }), { status: 500, headers: headersCORS });
        } finally {
            client?.release();
        }
    }

    if (url.pathname === "/homepage/adminTerminal/getOrders") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {
            let unconfirmedOrdersObject = await pool.query(
                'SELECT * FROM "OnlineStore"."Order" WHERE confirmed = false'
            );

            return new Response(JSON.stringify({ orderArray: unconfirmedOrdersObject.rows }), { status: 200, headers: headersCORS });
        } catch (err) {
            console.log(err, "Failed to get admin orders");
            return new Response(JSON.stringify({ error: "Server error admin order" }), { status: 500, headers: headersCORS });
        }
    }

    if (url.pathname === "/homepage/adminTerminal/confirmOrders") {
        if (request.method !== "GET") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }

        try {

            await pool.query(
                'UPDATE "OnlineStore"."Order" SET confirmed = true WHERE confirmed = false'
            );

            return new Response(JSON.stringify({ success: "Confirmed all unconfirmed orders" }), { status: 200, headers: headersCORS });
        } catch (err) {
            console.log(err, "Failed to get confirm orders");
            return new Response(JSON.stringify({ error: "Server error confirm admin order" }), { status: 500, headers: headersCORS });
        }
    }

    if (url.pathname === "/getCustomerOrders") {
       if (request.method !== "POST") {
            return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        } 
        const contentType = request.headers.get("Content-Type");
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS });
        }

        let data = await request.json()
        let userEmail = data.userToken;
        try {

            let orderProductResults = await pool.query(
                'SELECT o.orderId, o.e_mail, o.created_at, o.confirmed, c.productCode, c.amount, c.price, c.discountPrc, c.discountUseid FROM "OnlineStore"."Order" o JOIN "OnlineStore"."Contains" c ON c.orderId = o.orderId WHERE o.e_mail = $1', [userEmail]
            )

            return new Response(JSON.stringify({ orderArray: orderProductResults.rows }), { status: 200, headers: headersCORS })
        } catch (err) {
            console.log(err, "Failed to get customer orders");
            return new Response(JSON.stringify({ error: "Server error customer order" }), { status: 500, headers: headersCORS })
        }
    }

    if (url.pathname === "/customerDeleteOrder") {
        if (request.method !== "DELETE") {
             return new Response(JSON.stringify({error: "Wrong method"}), {status: 405, headers: headersCORS})
        }
        const contentType = request.headers.get("Content-Type")
        if (!contentType?.includes("application/json")) {
            return new Response(JSON.stringify({ error: "Content-type must be application/json" }), { status: 415, headers: headersCORS})
        }

        const data = await request.json()
        let client;
        try {
            client = await pool.connect();
            await client.query("BEGIN");

            const order = await client.query(
                'SELECT orderId FROM "OnlineStore"."Order" WHERE orderId = $1 AND e_mail = $2 AND confirmed = false', [data.orderId, data.userToken]
            );
            if (order.rows.length === 0) {
                await client.query("ROLLBACK");
                return new Response(JSON.stringify({ error: "Order can't be deleted" }), { status: 409, headers: headersCORS });
            }

            await client.query(
                'UPDATE "OnlineStore"."Product" p SET quantity = p.quantity + c.amount FROM "OnlineStore"."Contains" c WHERE c.productCode = p.code AND c.orderId = $1', [data.orderId]
            );

            await client.query('DELETE FROM "OnlineStore"."Contains" WHERE orderId = $1', [data.orderId]);
            await client.query('DELETE FROM "OnlineStore"."Order" WHERE orderId = $1', [data.orderId]);

            await client.query("COMMIT");
            return new Response(JSON.stringify({ success: "Order removed" }), { status: 200, headers: headersCORS });

        } catch (err) {
            if (client) await client.query("ROLLBACK");
            console.log(err, "Failed to delete a order");
            return new Response(JSON.stringify({ error: "Server error delete order" }), { status: 500, headers: headersCORS });
        } finally {
            client?.release();
        }
    }

    return serveDir(request, { fsRoot: "../Frontend" })
});
