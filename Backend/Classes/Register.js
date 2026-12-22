

export class Register {

    static forbiddenNameValues = ["!", "@", "#", "¤", "%", "&", "/", "(", ")", "=", "?", "`", "$", "€", "{", "}"];
    static forcedEmailValue = ["@gmail.com", "@me.com", "@hotmail.com", "@outlook.com", "@yahoo.com", "@icloud.com", "@mau.se"]

    static forcedPasswordValues = ["!", "@", "#", "¤", "%", "&", "/", "(", ")", "=", "?", "`", "$", "€", "{", "}"];

    #first_name
    #last_name
    #e_mail
    #address
    #city
    #country
    #phoneNumber
    #passKey
    #confirmPassKey

    constructor(first_name, last_name, e_mail, address, city, country, phoneNumber, passKey, confirmPassKey) {
        this.first_name = first_name;
        this.last_name = last_name;
        this.e_mail = e_mail;
        this.address = address;
        this.city = city;
        this.country = country;
        this.phoneNumber = phoneNumber;
        this.passKey = passKey;
        this.confirmPassKey = confirmPassKey;
        this.passKeyCheck();
    }

    get first_name() {
        return this.#first_name;
    }

    set first_name(value) {
        if (typeof value !== "string" || value.trim().length === 0 || value.length > 20 || Register.forbiddenNameValues.some(symbol => value.includes(symbol))) {
            throw new Error("Forbidden first name");
        } else {
            this.#first_name = value;
        }
    }

    get last_name() {
        return this.#last_name
    }

    set last_name(value) {
        if (typeof value !== "string" || value.trim().length === 0 || value.length > 25 || Register.forbiddenNameValues.some(symbol => value.includes(symbol))) {
            throw new Error("Forbidden last name");
        } else {
            this.#last_name = value;
        }
    }

    get e_mail() {
        return this.#e_mail
    }

    set e_mail(value) {
        if (typeof value !== "string" || value.trim().length === 0 || value.length > 50 || !Register.forcedEmailValue.some(domain => value.endsWith(domain))) {
            throw new Error("Email not accepted");
        } else {
            this.#e_mail = value;
        }
    }

    get address() {
        return this.#address
    }

    set address(value) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new Error("Address not accepted");
        } else {
            this.#address = value;
        }
    }

    get city() {
        return this.#city
    }

    set city(value) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new Error("City not accepted");
        } else {
            this.#city = value;
        }
    }

    get country() {
        return this.#country
    }

    set country(value) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new Error("Country not accepted");
        } else {
            this.#country = value;
        }
    }

    get phoneNumber() {
        return this.#phoneNumber
    }

    set phoneNumber(value) {
        if (typeof value !== "string") {
            throw new Error("Phone number not accepted");
        }
        const phone = value.trim();
        if (phone.length < 7 || phone.length > 15) {
            throw new Error("Phone number length not accepted");
        }
        if (isNaN(Number(phone))) {
            throw new Error("Phone number has characters");
        }
        this.#phoneNumber = phone;
    }

    get passKey() {
        return this.#passKey
    }

    set passKey(value) {
        if (typeof value !== "string" || value.trim().length < 5 || !Register.forcedPasswordValues.some(symbol => value.includes(symbol))) {
            throw new Error("Password too short or missing special character")
        } else {
            this.#passKey = value;
        }
    }

    get confirmPassKey() {
        return this.#confirmPassKey
    }

    set confirmPassKey(value) {
        if (typeof value !== "string" || value.trim().length < 5 || !Register.forcedPasswordValues.some(symbol => value.includes(symbol))) {
            throw new Error("Password too short or missing special character")
        } else {
            this.#confirmPassKey = value;
        }
    }

    passKeyCheck() {
        if(this.#passKey !== this.#confirmPassKey) {
            throw new Error("Password does not match")
        } else {
            return true;
        }
    }
}