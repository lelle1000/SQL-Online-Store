import { revealAdminPane } from "./functions.js";

let userToken = null;
let shoppingCart = [];

const logInPopUp = document.getElementById("logInPopup")
const logInNavButton = document.getElementById("logInNavButton")
const logInPopUpClickHere = document.getElementById("loginPopupClickHere")

const registerPopUp = document.getElementById("registerPopup")
const registerNavButton = document.getElementById("registerNavButton")
const registerPopUpClickHere = document.getElementById("registerPopupClickHere")

const closePopUpButton = document.querySelectorAll(".closePopUp")
const popUpBackStep = document.querySelectorAll(".popUpBackStep")

const adminPopUp = document.getElementById("adminPopUp")
const adminNavButton = document.getElementById("adminController")

const adminTerminalPane = document.getElementById("adminTerminalPane")

const mainContainer = document.getElementById("mainContainer")
const storeNavButton = document.getElementById("storeNavButton")
const storeContainer = document.getElementById("storeContainer")

const userCartListContainer = document.getElementById("userCartListContainer")

const logIn = document.getElementById("logIn")
const emailLogInInputField = document.getElementById("emailInputLogIn")
const passwordLogInInputField = document.getElementById("passwordInputLogIn")

const popupTitleLogin = document.getElementById("popupTitleLogin")

const register = document.getElementById("register")

const firstNameRegisterInputField = document.getElementById("firstNameInputRegister")
const lastNameRegisterInputField = document.getElementById("lastNameInputRegister")
const emailRegisterInputField = document.getElementById("emailInputRegister")
const addressInputRegister = document.getElementById("addressInputRegister")
const cityInputRegister = document.getElementById("cityInputRegister")
const countryInputRegister = document.getElementById("countryInputRegister")
const phoneNumberInputRegister = document.getElementById("phoneNumberInputRegister")
const passwordRegisterInputField = document.getElementById("passwordInputRegisterCheck")
const confirmPasswordRegisterInputField = document.getElementById("confirmPasswordInputRegisterCheck")

const popupTitleRegister = document.getElementById("popupTitleRegister")

const navButtonContainerLogIn = document.getElementById("navButtonContainerLogIn")
const navButtonContainerRegister = document.getElementById("navButtonContainerRegister")
const navButtonContainerUser = document.getElementById("navButtonContainerUser")

const userNavButton = document.getElementById("userNavButton")
const userInformationContainer = document.getElementById("userInformationContainer")

const shoppingItemAmount = document.getElementById("shoppingItemAmount")

const supplierInputName = document.getElementById("supplierInputName")
const supplierInputPhone = document.getElementById("supplierInputPhone")
const supplierInputAddress = document.getElementById("supplierInputAddress")
const addSupplierButton = document.getElementById("addSupplierButton")

const addSupplierPane = document.getElementById("addSupplierPane")
const addSupplierButtonTerminal = document.getElementById("addSupplierButtonTerminal")

const addProductPane = document.getElementById("addProductPane")
const addProductButtonTerminal = document.getElementById("addProductButtonTerminal")

const descriptionInputName = document.getElementById("descriptionInputName")
const productSupplierSelection = document.getElementById("productSupplierSelection")
const productInputQuantity = document.getElementById("productInputQuantity")
const productInputPrice = document.getElementById("productInputPrice")

const addProductButton = document.getElementById("addProductButton")

const productQuantityPane = document.getElementById("productQuantityPane")
const increaseDecreaseProductButtonTerminal = document.getElementById("increaseDecreaseProductButtonTerminal")

const chooseProductSelection = document.getElementById("chooseProductSelection")
const productInStock = document.getElementById("productInStock")
const changeQuantityButton = document.getElementById("changeQuantityButton")
const productInputNewQuantity = document.getElementById("productInputNewQuantity")

const deleteProductPane = document.getElementById("deleteProductPane")
const deleteProductButtonTerminal = document.getElementById("deleteProductButtonTerminal")

const chooseProductDeleteSelection = document.getElementById("chooseProductDeleteSelection")
const deleteProductButton = document.getElementById("deleteProductButton")

const searchProductPane = document.getElementById("searchProductPane")
const findProductButtonTerminal = document.getElementById("findProductButtonTerminal")

const searchProductAdminInput = document.getElementById("searchProductAdminInput")

const productSearchNameAdmin = document.getElementById("productSearchNameAdmin")
const productSearchIdAdmin = document.getElementById("productSearchIdAdmin")
const productSearchQuantityAdmin = document.getElementById("productSearchQuantityAdmin")
const productSearchPriceAdmin = document.getElementById("productSearchPriceAdmin")
const productSearchSupplierAdmin = document.getElementById("productSearchSupplierAdmin")

const searchProductListAdminContainer = document.getElementById("searchProductListAdminContainer")

const addDiscountPane = document.getElementById("addDiscountPane")
const addDiscountButtonTerminal = document.getElementById("addDiscountButtonTerminal")

const discountCreationNameInput = document.getElementById("discountCreationNameInput")
const createDiscountButton = document.getElementById("createDiscountButton")

const applyDiscountPane = document.getElementById("applyDiscountPane")
const applyDiscountButtonTerminal = document.getElementById("applyDiscountButtonTerminal")

const chooseDiscountApplySelection = document.getElementById("chooseDiscountApplySelection")
const chooseProductApplySelection = document.getElementById("chooseProductApplySelection")
const discountPercentageInput = document.getElementById("discountPercentageInput")
const selectedDiscountProducts = document.getElementById("selectedDiscountProducts")
const discountStartDateInput = document.getElementById("discountStartDateInput")
const discountEndDateInput = document.getElementById("discountEndDateInput")
const applyDiscountButton = document.getElementById("applyDiscountButton")

const discountHistoryPane = document.getElementById("discountHistoryPane")
const discountHistoryButtonTerminal = document.getElementById("discountHistoryButtonTerminal")

const discountHistoryContainer = document.getElementById("discountHistoryContainer")

const storeSearchField = document.getElementById("storeSearchField")
const storeMinInput = document.getElementById("storeMinInput")
const storeMaxInput = document.getElementById("storeMaxInput")

const shoppingBagNavButton = document.getElementById("shoppingBagNavButton")

const shopplingListPopupContainer = document.getElementById("shopplingListPopupContainer")
const shoppingListInCartContainer = document.getElementById("shoppingListInCartContainer")
const totalOrderCost = document.getElementById("totalOrderCost")
const orderProductButton = document.getElementById("orderProductButton")

const customerOrdersPopupContainer = document.getElementById("customerOrdersPopupContainer")
const ordersInListContainer = document.getElementById("ordersInListContainer");

const orderHistoryButton = document.getElementById("orderHistoryButton")
const logOutButton = document.getElementById("logOutButton")

const seeNewOrdersPane = document.getElementById("seeNewOrdersPane")
const seeNewOrdersButtonTerminal = document.getElementById("seeNewOrdersButtonTerminal")

const adminSeeAllOrdersContainer = document.getElementById("adminSeeAllOrdersContainer")
const confirmAllOrdersButton = document.getElementById("confirmAllOrdersButton")


closePopUpButton.forEach(button => {
    button.addEventListener("click", (event) => {
        const target = event.currentTarget.closest(".POPUP")
        
        target.classList.add("HIDE")
        target.classList.remove("REVEAL")
    });
});

popUpBackStep.forEach(button => {
    button.addEventListener("click", (event) => {
        const target = event.currentTarget.closest(".popUpPane")
        
        target.classList.add("HIDE")
        target.classList.remove("REVEAL")

    adminTerminalPane.classList.add("REVEAL")
    adminTerminalPane.classList.remove("HIDE")
});
});

logInNavButton.addEventListener("click", () => {
    if(logInPopUp.classList.contains("REVEAL")) {
        logInPopUp.classList.add("HIDE")
        logInPopUp.classList.remove("REVEAL")
        return;
    }

    logInPopUp.classList.add("REVEAL")
    logInPopUp.classList.remove("HIDE")
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
})

logInPopUpClickHere.addEventListener("click", () => {
    registerPopUp.classList.add("REVEAL")
    registerPopUp.classList.remove("HIDE")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

registerNavButton.addEventListener("click", () => {
    if(registerPopUp.classList.contains("REVEAL")) {
        registerPopUp.classList.add("HIDE")
        registerPopUp.classList.remove("REVEAL")
        return;
    }

    registerPopUp.classList.add("REVEAL")
    registerPopUp.classList.remove("HIDE")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

registerPopUpClickHere.addEventListener("click", () => {
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
    logInPopUp.classList.add("REVEAL")
    logInPopUp.classList.remove("HIDE")
})

adminNavButton.addEventListener("click", () => {
    if(adminPopUp.classList.contains("REVEAL")) {
        adminPopUp.classList.add("HIDE")
        adminPopUp.classList.remove("REVEAL")
        registerPopUp.classList.add("HIDE")
        registerPopUp.classList.remove("REVEAL")
        logInPopUp.classList.add("HIDE")
        logInPopUp.classList.remove("REVEAL")
        return;
    }
    adminPopUp.classList.remove("HIDE")
    adminPopUp.classList.add("REVEAL")

    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

userNavButton.addEventListener("click", () => {
    if (userInformationContainer.classList.contains("HIDE")) {
        userInformationContainer.classList.remove("HIDE")
        userInformationContainer.classList.add("REVEAL")
    } else {
        userInformationContainer.classList.remove("REVEAL")
        userInformationContainer.classList.add("HIDE")
    }
})

logIn.addEventListener("click", async () => {
    const response = await fetch("http://localhost:8000/homepage/login", {
        method: "POST",
        body: JSON.stringify({e_mail: emailLogInInputField.value, passKey: passwordLogInInputField.value}),
        headers: { "Content-Type": "application/json" }
    });
    const resourceBody = await response.json();

    if (response.status === 200) {
        userToken = resourceBody.token
        if (resourceBody.adminKey === true) {
            adminNavButton.classList.add("REVEAL")
            adminNavButton.classList.remove("HIDE")
        }

        logInPopUp.style.border = "1px solid green"
        emailLogInInputField.value = ""
        passwordLogInInputField.value = ""
        let success = setTimeout(() => {
            logInPopUp.style.border = ""
            logInPopUp.classList.add("HIDE")
            logInPopUp.classList.remove("REVEAL")
            navButtonContainerRegister.classList.add("HIDE")
            navButtonContainerRegister.classList.remove("REVEAL")
            navButtonContainerLogIn.classList.add("HIDE")
            navButtonContainerLogIn.classList.remove("REVEAL")
            navButtonContainerUser.classList.add("REVEAL")
            navButtonContainerUser.classList.remove("HIDE")
            userCartListContainer.classList.add("REVEAL")
            userCartListContainer.classList.remove("HIDE")
            userNavButton.textContent = `${resourceBody.first_name} ${resourceBody.last_name}`
        }, 2000);
    } else {
        logInPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            logInPopUp.style.border = ""
        }, 2000);
    }

})

register.addEventListener("click", async () => {
    
    const response = await fetch("http://localhost:8000/homepage/register", {
        method: "POST",
        body: JSON.stringify({first_name: firstNameRegisterInputField.value, last_name: lastNameRegisterInputField.value, e_mail: emailRegisterInputField.value, address: addressInputRegister.value, city: cityInputRegister.value, country: countryInputRegister.value, phoneNumber: phoneNumberInputRegister.value, passKey: passwordRegisterInputField.value, confirmPassKey: confirmPasswordRegisterInputField.value}),
        headers: { "Content-Type": "application/json" }
    });
    
    const resourceBody = await response.json();  
    
     
    if (response.status === 201) {
        userToken = resourceBody.token;

        registerPopUp.style.border = "1px solid green"
        firstNameRegisterInputField.value = "";
        lastNameRegisterInputField.value = "";
        emailRegisterInputField.value = "";
        addressInputRegister.value = "";
        cityInputRegister.value = "";
        countryInputRegister.value = "";
        phoneNumberInputRegister.value = "";
        passwordRegisterInputField.value = "";
        confirmPasswordRegisterInputField.value = "";
        let success = setTimeout(() => {
            registerPopUp.style.border = ""
            registerPopUp.classList.add("HIDE")
            registerPopUp.classList.remove("REVEAL")
            navButtonContainerRegister.classList.add("HIDE")
            navButtonContainerRegister.classList.remove("REVEAL")
            navButtonContainerLogIn.classList.add("HIDE")
            navButtonContainerLogIn.classList.remove("REVEAL")
            navButtonContainerUser.classList.add("REVEAL")
            navButtonContainerUser.classList.remove("HIDE")
            userCartListContainer.classList.add("REVEAL")
            userCartListContainer.classList.remove("HIDE")
            userNavButton.textContent = `${resourceBody.first_name} ${resourceBody.last_name}`

        }, 2000);

    } else {
        registerPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            registerPopUp.style.border = ""
        }, 2000);
    }

})

async function checkUser(token) {
    let response = await fetch("http://localhost:8000/loggedIn", {
        method: "POST",
        body: JSON.stringify({userToken: userToken}),
        headers: {"Content-Type": "application/json"}
    })

    if (response.status === 200) {
        return true;
    } else {
        return false;
    }
}

addSupplierButtonTerminal.addEventListener("click", () => {
    revealAdminPane(addSupplierPane, adminTerminalPane)
})

addSupplierButton.addEventListener("click", async () => {
    const response = await fetch("http://localhost:8000/homepage/adminTerminal/addSupplier", {
        method: "POST",
        body: JSON.stringify({supplierName: supplierInputName.value, supplierPhone: supplierInputPhone.value, supplierAddress: supplierInputAddress.value}),
        headers: { "Content-Type": "application/json" }
    });
    
    if (response.status === 201) {
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
            supplierInputName.value = ""
            supplierInputPhone.value = ""
            supplierInputAddress.value = ""
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
            
        }, 2000);
    }
})

addProductButtonTerminal.addEventListener("click", async () => {
    await populateSuppliers()
    revealAdminPane(addProductPane, adminTerminalPane)
})

async function populateSuppliers() {
    let response = await fetch("/suppliers")
    let data = await response.json()

    if (response.status === 200) {
        data.supplierArray.forEach(supplier => {
            productSupplierSelection.innerHTML += `<option value="${supplier.supplierid}">${supplier.suppliername} (${supplier.address})</option>`
        });
    } else {
        return console.log("Failed to fetch suppliers");
    }
    
}

addProductButton.addEventListener("click", async () => {
    const response = await fetch("http://localhost:8000/homepage/adminTerminal/addProduct", {
        method: "POST",
        body: JSON.stringify({productDescription: descriptionInputName.value, productSupplierSelectionId: productSupplierSelection.value, productQuantity: productInputQuantity.value, productPrice: productInputPrice.value}),
        headers: { "Content-Type": "application/json" }
    })

    if (response.status === 200) {
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
            descriptionInputName.value = ""
            productSupplierSelection.value = ""
            productInputQuantity.value = ""
            productInputPrice.value = ""
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
            
        }, 2000);
    }
})

increaseDecreaseProductButtonTerminal.addEventListener("click", async () => {
    await getProducts(chooseProductSelection)
    revealAdminPane(productQuantityPane, adminTerminalPane)
})

async function getProducts(selection) {
    let response = await fetch("http://localhost:8000/products");
    let data = await response.json()

    if (response.status === 200) {
        selection.innerHTML = "";
        data.productsArray.forEach(product => {
            selection.innerHTML += `<option data-code="${product.code}" data-name="${product.productname}" data-supplierName="${product.suppliername}" data-address="${product.address}" value="${product.quantity}">${product.code}: ${product.productname} (${product.suppliername}, ${product.address})</option>`
        });
    } else {
        console.log("Failed to fetch products");
    }
}

chooseProductSelection.addEventListener("change", () => {
    productInStock.textContent = chooseProductSelection.value;
})

changeQuantityButton.addEventListener("click", async () => {
    let response = await fetch("http://localhost:8000/homepage/adminTerminal/modifyProductQuantity", {
        method: "POST",
        body: JSON.stringify({newQuantity: productInputNewQuantity.value, productCode: chooseProductSelection.options[chooseProductSelection.selectedIndex].dataset.code}),
        headers: {"Content-Type": "application/json"}
    });

    if (response.status === 200) {
        await getProducts(chooseProductSelection);
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
            chooseProductSelection.value = ""
            productInStock.textContent = ""
            productInputNewQuantity.value = "";
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
            
        }, 2000);
    }
})

deleteProductButtonTerminal.addEventListener("click", async () => {
    await getProducts(chooseProductDeleteSelection)
    revealAdminPane(deleteProductPane, adminTerminalPane)
})

async function getRemoveableProducts(selection) {
    let response = await fetch("http://localhost:8000/removeableProducts");
    let data = await response.json()

    if (response.status === 200) {
        selection.innerHTML = "";
        data.productsArray.forEach(product => {
            selection.innerHTML += `<option data-code="${product.code}" value="${product.quantity}">${product.code}: ${product.productname} (${product.suppliername}, ${product.address})</option>`
        });
    } else {
        console.log("Failed to fetch products");
    }
}

deleteProductButton.addEventListener("click", async () => {
    const response = await fetch("http://localhost:8000/homepage/adminTerminal/deleteProduct", {
        method: "DELETE",
        body: JSON.stringify({currentProductCode: chooseProductDeleteSelection.options[chooseProductDeleteSelection.selectedIndex].dataset.code}),
        headers: {"Content-Type": "application/json"}
    })

    if (response.status === 200) {
        await getRemoveableProducts(chooseProductDeleteSelection);
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
            
        }, 2000);
    }
})

findProductButtonTerminal.addEventListener("click", async () => {
    revealAdminPane(searchProductPane, adminTerminalPane)
})

let latestSearch = 0;
async function searchProducts(currentSearch) {
    const thisSearch = ++latestSearch;
    const response = await fetch(`http://localhost:8000/homepage/adminTerminal/searchProduct?search=${encodeURIComponent(currentSearch)}`);
    if (response.status !== 200) {
        return;
    } else {
        const data = await response.json();
        if (thisSearch !== latestSearch) {
            return;
        }

        searchProductListAdminContainer.innerHTML = ""
        for (const p of data.productArray) {
            let item = document.createElement("li")
            item.classList.add("searchListItem");
            item.textContent = `${p.code}: ${p.productname} (${p.suppliername})`
            searchProductListAdminContainer.append(item)
            
            item.addEventListener("click", () => {
                productSearchNameAdmin.textContent = p.productname;
                productSearchIdAdmin.textContent = p.code;
                productSearchQuantityAdmin.textContent = p.quantity;
                productSearchPriceAdmin.textContent = p.baseprice;
                productSearchSupplierAdmin.textContent = `${p.suppliername} (${p.address})`;
                searchProductAdminInput.value = ""
                searchProductListAdminContainer.innerHTML = ""
            })
        }
    }
}

searchProductAdminInput.addEventListener("input", async () => {
    await searchProducts(searchProductAdminInput.value)
})

addDiscountButtonTerminal.addEventListener("click", () => {
    revealAdminPane(addDiscountPane, adminTerminalPane)
})

createDiscountButton.addEventListener("click", async () => {
    const response = await fetch("http://localhost:8000/homepage/adminTerminal/addDiscount", {
        method: "POST",
        body: JSON.stringify({ discountName: discountCreationNameInput.value }),
        headers: {"Content-Type": "application/json"}
    });

    if (response.status === 200) {
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
            discountCreationNameInput.value = ""
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
        }, 2000);
    }
})

async function getDiscounts(selection) {
    let response = await fetch("http://localhost:8000/discounts")
    let data = await response.json()

    if (response.status === 200) {
        selection.innerHTML = "";
        data.discountsArray.forEach(discount => {
            selection.innerHTML += `<option value="${discount.code}">${discount.reason}</option>`
        });
    } else {
        console.log("Failed to fetch discounts");
    }
}

applyDiscountButtonTerminal.addEventListener("click", async () => {
    await getDiscounts(chooseDiscountApplySelection)
    await getProducts(chooseProductApplySelection)
    revealAdminPane(applyDiscountPane, adminTerminalPane)
})

chooseProductApplySelection.addEventListener("change", async () => {
    let item = chooseProductApplySelection.options[chooseProductApplySelection.selectedIndex]
    let code = item.dataset.code;

    const container = document.createElement("div");
    container.dataset.code = code;

    const text = document.createElement("p");
    text.textContent = `${code}: ${item.dataset.name} (${item.dataset.suppliername}, ${item.dataset.address})`;

    const button = document.createElement("button");
    button.textContent = "Remove";
    button.addEventListener("click", () => {
        chooseProductApplySelection.add(item);
        container.remove();
    });

    container.append(text, button);
    selectedDiscountProducts.append(container);

    item.remove();
    chooseProductApplySelection.value = "";
})

discountStartDateInput.min = new Date().toLocaleDateString("sv-SE");
discountEndDateInput.min = discountStartDateInput;

applyDiscountButton.addEventListener("click", async () => {
    let productCodes = []
    let divRows = document.querySelectorAll("#selectedDiscountProducts div")
    for (let div of divRows) {
        productCodes.push(Number(div.dataset.code))
    }

    let discountCode = chooseDiscountApplySelection.options[chooseDiscountApplySelection.selectedIndex].value;

    let response = await fetch("http://localhost:8000/homepage/adminTerminal/applyDiscount", {
        method: "POST",
        body: JSON.stringify({codeArray: productCodes, discountPercentage: discountPercentageInput.value, startDate: discountStartDateInput.value, endDate: discountEndDateInput.value, discountCode: discountCode}),
        headers: {"Content-Type": "application/json"}
    })

    if (response.status === 200) {
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
            discountPercentageInput.value = ""
            for (const button of selectedDiscountProducts.querySelectorAll("button")) {
                button.click();
            }
            chooseProductApplySelection.value = "";
        }, 2000);
    } else {
        adminPopUp.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
        }, 2000);
    }
})

async function getDiscountHistory(container) {
    let response = await fetch("http://localhost:8000/homepage/adminTerminal/discountHistory");
    let data = await response.json()
    container.innerHTML = ""
    if (response.status === 200) {
        for(const row of data.infoArray) {
            let oldPrice = Number(row.baseprice) 
            let newPrice = (oldPrice * (1 - row.percentageoff / 100)).toFixed(2);
            container.innerHTML += `
                <div> ${row.productcode}: <span class="productTitleName">${row.productname}</span>, <span id="discountTitleSpan">Discount</span>: ${row.reason} | <span class="discountDateSpan">${row.start_date}</span> TO <span class="discountDateSpan">${row.end_date}</span> | <span id="discountPercentageSpan">${row.percentageoff}%</span> (Old: <span class="oldPrice">${oldPrice}</span>, New: <span id="discountNewPriceSpan">${newPrice}</span>)
            `
        }
    } else {
        console.log("Failed to fetch discount History Products");
    }

}

discountHistoryButtonTerminal.addEventListener("click", async () => {
    await getDiscountHistory(discountHistoryContainer)
    revealAdminPane(discountHistoryPane, adminTerminalPane)
})

async function getStoreProducts(container) {
    let response = await fetch("http://localhost:8000/getStoreProducts")
    let data = await response.json()

    container.innerHTML = ""
    if (response.status === 200) {
        
        
        for (const row of data.discountProductArray) {
            if (shoppingCart.some(obj => obj.productCode == row.code)) {
                continue;
            }
            let oldPrice = Number(row.baseprice) 
            let newPrice = (oldPrice * (1 - row.percentageoff / 100)).toFixed(2);
            
            let div = document.createElement("div")
            div.value = `${newPrice}`
            div.dataset.productCode = `${row.code}`

            container.append(div)

            let p1 = document.createElement("p");
            p1.textContent = `${row.code}: ${row.productname} (In Stock: ${row.quantity})`

            let p2 = document.createElement("p");
            p2.textContent = `Discount | ${row.reason} | ${row.percentageoff}%`

            let p3 = document.createElement("p");
            p3.textContent = `Price ${newPrice}kr`

            let p4 = document.createElement("p");
            p4.textContent = `Supplier: ${row.suppliername} (${row.address})`

            let quantityDiv = document.createElement("div")
            let pQuantity = document.createElement("p")

            pQuantity.textContent = `Type amount (Max: ${row.quantity})`

            let input = document.createElement("input")

            input.type = "number"
            input.min = 0
            input.max = row.quantity

            div.append(p1)
            div.append(p2)
            div.append(p3)
            div.append(p4)
            quantityDiv.append(pQuantity)
            quantityDiv.append(input)
            div.append(quantityDiv)

            let button = document.createElement("button")
            button.textContent = "Add to cart"

            button.addEventListener("click", async () => {
                const amount = Number(input.value)
               if (await checkUser(userToken) && !shoppingCart.some(obj => obj.productCode == div.dataset.code) && Number.isInteger(amount) && amount > 0 && amount <= row.quantity) {
                    shoppingCart.push({productCode: div.dataset.productCode, productName: row.productname, productPrice: div.value, amountChosen: input.value, discount: row.percentageoff})
                    shoppingItemAmount.textContent = shoppingCart.length;
                    console.log(shoppingCart);
                    updateCart(shoppingListInCartContainer)
                    div.style.border = "1px solid green"
                    let success = setTimeout(() => {
                        div.style.border = ""
                        div.remove()
                    }, 2000);
                } else {
                    div.style.border = "1px solid red"
                    let fail = setTimeout(() => {
                        div.style.border = ""
                    }, 2000);
                }
            })

            div.append(button)
        }

        for (const row of data.noDiscountProductArray) {
            if (shoppingCart.some(obj => obj.productCode == row.code)) {
                continue;
            }
            let price = Number(row.baseprice) 

            let div = document.createElement("div")
            div.value = `${price}`
            div.dataset.productCode = `${row.code}`
            
            container.append(div)

            let p1 = document.createElement("p");
            p1.textContent = `${row.code}: ${row.productname} (In Stock: ${row.quantity})`

            let p2 = document.createElement("p");
            p2.textContent = `Discount | No Discount | 0%`

            let p3 = document.createElement("p");
            p3.textContent = `Price: ${price}kr`

            let p4 = document.createElement("p");
            p4.textContent = `Supplier: ${row.suppliername} (${row.address})`

            let quantityDiv = document.createElement("div")
            let pQuantity = document.createElement("p")

            pQuantity.textContent = `Type amount (Max: ${row.quantity})`

            let input = document.createElement("input")

            input.type = "number"
            input.min = 0
            input.max = row.quantity

            div.append(p1)
            div.append(p2)
            div.append(p3)
            div.append(p4)
            quantityDiv.append(pQuantity)
            quantityDiv.append(input)
            div.append(quantityDiv)

            

            let button = document.createElement("button")
            button.textContent = "Add to cart"

            button.addEventListener("click", async () => {
                const amount = Number(input.value)
                if (await checkUser(userToken) && !shoppingCart.some(obj => obj.productCode == div.dataset.code) && Number.isInteger(amount) && amount > 0 && amount <= row.quantity) {
                    shoppingCart.push({productCode: div.dataset.productCode, productName: row.productname, productPrice: div.value, amountChosen: input.value, discount: "No Discount"})
                    shoppingItemAmount.textContent = shoppingCart.length;
                    console.log(shoppingCart);
                    updateCart(shoppingListInCartContainer)
                    div.style.border = "1px solid green"
                    let success = setTimeout(() => {
                        div.style.border = ""
                        div.remove()
                    }, 2000);
                } else {
                    div.style.border = "1px solid red"
                    let fail = setTimeout(() => {
                        div.style.border = ""
                    }, 2000);
                }
            })

            div.append(button)
        }

    } else {
        console.log("Failed to fetch store products");
        
    }
}

storeNavButton.addEventListener("click", async () => {
    if (mainContainer.classList.contains("REVEAL")) {
        mainContainer.classList.add("HIDE")
        mainContainer.classList.remove("REVEAL")
    } else {
        mainContainer.classList.add("REVEAL")
        mainContainer.classList.remove("HIDE")
        await getStoreProducts(storeContainer)
    }
})

let recentSearch = 0;
async function searchStoreProducts(currentSearch, minPrice, maxPrice) {
    const thisSearch = ++recentSearch;
    
    const response = await fetch(`http://localhost:8000/store/searchProduct?search=${encodeURIComponent(currentSearch)}&min=${encodeURIComponent(minPrice)}&max=${encodeURIComponent(maxPrice)}`);
    if (response.status !== 200) {
        return;
    } else {
        const data = await response.json();
        if (thisSearch !== recentSearch) {
            return;
        }

        storeContainer.innerHTML = ""
        for (const row of data.productsArray) {
            let price = Number(row.baseprice) 

            let div = document.createElement("div")
            div.value = `${price}`
            div.dataset.productCode = `${row.code}`
            
            storeContainer.append(div)

            let p1 = document.createElement("p");
            p1.textContent = `${row.code}: ${row.productname} (In Stock: ${row.quantity})`

            let p2 = document.createElement("p");
             p2.textContent = row.percentageoff !== null
                ? `Discount | ${row.reason} | ${row.percentageoff}%`
                : `Discount | No Discount | 0%`;

            let p3 = document.createElement("p");
            p3.textContent = `Price: ${price}kr`

            let p4 = document.createElement("p");
            p4.textContent = `Supplier: ${row.suppliername} (${row.address})`

            let quantityDiv = document.createElement("div")
            let pQuantity = document.createElement("p")

            pQuantity.textContent = `Type amount (Max: ${row.quantity})`

            let input = document.createElement("input")

            input.type = "number"
            input.min = 0
            input.max = row.quantity

            div.append(p1)
            div.append(p2)
            div.append(p3)
            div.append(p4)
            quantityDiv.append(pQuantity)
            quantityDiv.append(input)
            div.append(quantityDiv)

            let button = document.createElement("button")
            button.textContent = "Add to cart"

            
            button.addEventListener("click", async () => {
                const amount = Number(input.value)
                if (await checkUser(userToken) && !shoppingCart.some(obj => obj.productCode == div.dataset.code) && Number.isInteger(amount) && amount > 0 && amount <= row.quantity) {
                    shoppingCart.push({productCode: div.dataset.productCode, productName: row.productname, productPrice: div.value, amountChosen: input.value, discount: row.percentageoff})
                    shoppingItemAmount.textContent = shoppingCart.length;
                    console.log(shoppingCart);
                    updateCart(shoppingListInCartContainer)
                    div.style.border = "1px solid green"
                    let success = setTimeout(() => {
                        div.style.border = ""
                        div.remove()
                    }, 2000);
                } else {
                    div.style.border = "1px solid red"
                    let fail = setTimeout(() => {
                        div.style.border = ""
                    }, 2000);
                }
            })

            div.append(button)
        }
    }
}

storeSearchContainer.addEventListener("input", async () => {
    await searchStoreProducts(storeSearchField.value, storeMinInput.value, storeMaxInput.value)
})

shoppingBagNavButton.addEventListener("click", () => {
    if(shopplingListPopupContainer.classList.contains("REVEAL")) {
        shopplingListPopupContainer.classList.add("HIDE")
        shopplingListPopupContainer.classList.remove("REVEAL")
        return;
    }

    shopplingListPopupContainer.classList.add("REVEAL")
    shopplingListPopupContainer.classList.remove("HIDE")
})

function updateCart(container) {
    container.innerHTML = "";
    let total = 0;
    for (const item of shoppingCart) {
        total += item.amountChosen * item.productPrice;
        const div = document.createElement("div");

        const p = document.createElement("p");
        p.textContent = `${item.productCode}: ${item.productName} | Amount: ${item.amountChosen}, Price: ${item.productPrice} | Discount: ${item.discount} %`;

        const button = document.createElement("button");
        button.textContent = "Remove";
        button.addEventListener("click", () => {
            shoppingCart.splice(shoppingCart.indexOf(item), 1);
            shoppingItemAmount.textContent = shoppingCart.length;

            updateCart(container);
            getStoreProducts(storeContainer)
        });

        div.append(p, button);
        container.append(div);
    }
    totalOrderCost.textContent = total.toFixed(2);
}

orderProductButton.addEventListener("click", async () => {
    let response = await fetch("http://localhost:8000/store/orderProducts", {
        method: "POST",
        body: JSON.stringify({shoppingCartArray: shoppingCart, userToken: userToken}),
        headers: {"Content-Type": "application/json"}
    })

    if (response.status === 200) {
        shopplingListPopupContainer.style.border = "1px solid green"
        let success = setTimeout(() => {
            shopplingListPopupContainer.style.border = ""
            shoppingCart = []
            updateCart(shoppingListInCartContainer)
            getStoreProducts(storeContainer)
            shoppingItemAmount.textContent = shoppingCart.length;
        }, 2000);
    } else {
        shopplingListPopupContainer.style.border = "1px solid red"
        let fail = setTimeout(() => {
            shopplingListPopupContainer.style.border = ""
        }, 2000);
    }
})

seeNewOrdersButtonTerminal.addEventListener("click", async () => {
    await populateOrderContainer(adminSeeAllOrdersContainer)
    revealAdminPane(seeNewOrdersPane, adminTerminalPane)
})

async function populateOrderContainer(container) {
    let response = await fetch("http://localhost:8000/homepage/adminTerminal/getOrders")
    let data = await response.json()
    container.innerHTML = ""
    if (response.status === 200) {
        for (const order of data.orderArray) {
            container.innerHTML += `
                <div>Id: ${order.orderid} | Ordered by: ${order.e_mail} | Created at: ${order.created_at} | Confirm status: ${order.confirmed}</div>
            `
        }
    } else {
        console.log("Failed to fetch orders");
    }
}

confirmAllOrdersButton.addEventListener("click", async () => {
    let response = await fetch("http://localhost:8000/homepage/adminTerminal/confirmOrders");

    if (response.status === 200) {
        adminSeeAllOrdersContainer.innerHTML = ""
        adminPopUp.style.border = "1px solid green"
        let success = setTimeout(() => {
            adminPopUp.style.border = ""
        }, 2000);
    } else {
        shopplingListPopupContainer.style.border = "1px solid red"
        let fail = setTimeout(() => {
            adminPopUp.style.border = ""
        }, 2000);
    }
})

logOutButton.addEventListener("click", () => {
    shoppingCart = [];
    userToken = null;
    updateCart(shoppingListInCartContainer)

    userInformationContainer.classList.add("HIDE")
    userInformationContainer.classList.remove("REVEAL")

    navButtonContainerUser.classList.add("HIDE")
    navButtonContainerUser.classList.remove("REVEAL")

    userCartListContainer.classList.add("HIDE")
    userCartListContainer.classList.remove("REVEAL")

    navButtonContainerLogIn.classList.add("REVEAL")
    navButtonContainerLogIn.classList.remove("HIDE")

    navButtonContainerRegister.classList.add("REVEAL")
    navButtonContainerRegister.classList.remove("HIDE")
    
})

orderHistoryButton.addEventListener("click", async () => {
    await getCustomerOrders(ordersInListContainer)
    revealAdminPane(customerOrdersPopupContainer, adminPopUp)
})

async function getCustomerOrders(container) {
    let response = await fetch("http://localhost:8000/getCustomerOrders", {
        method: "POST",
        body: JSON.stringify({userToken: userToken}),
        headers: {"Content-Type": "application/json"}
    })
    let data = await response.json()

    container.innerHTML = ""
    if (response.status === 200) {
       const orders = [];

        for (const row of data.orderArray) {
            let order = orders.find(o => o.orderid === row.orderid);

            if (!order) {
                order = { orderid: row.orderid, confirmed: row.confirmed, items: [] };
                orders.push(order);
            }
            order.items.push(row);
        }

        for (const order of orders) {
            const orderDiv = document.createElement("div");

            let text = `Order ${order.orderid}: `;
            for (const item of order.items) {
                text += `Product ${item.productcode}, amount: ${item.amount}, price: ${item.price}kr | `;
            }

            const info = document.createElement("p");
            info.textContent = text;
            orderDiv.append(info);

            if (order.confirmed) {
                const status = document.createElement("p");
                status.textContent = "Status: Confirmed";
                orderDiv.append(status);
            } else {
                const button = document.createElement("button");
                button.textContent = "Remove";
                button.addEventListener("click", async () => {
                    let response2 = await fetch("http://localhost:8000/customerDeleteOrder", {
                        method: "DELETE",
                        body: JSON.stringify({orderId: order.orderid, userToken: userToken}),
                        headers: {"Content-Type": "application/json"}
                    })
                    if (response2.status === 200) {
                        orderDiv.style.border = "1px solid green"
                        let success = setTimeout(async () => {
                            orderDiv.style.border = ""
                            await getCustomerOrders(ordersInListContainer)
                            await getStoreProducts(storeContainer)
                        }, 2000);
                    } else {
                        orderDiv.style.border = "1px solid red"
                        let fail = setTimeout(() => {
                            orderDiv.style.border = ""
                        }, 2000);
                    }
                });
                orderDiv.append(button);
            }

            container.append(orderDiv);
        }
    }
}

