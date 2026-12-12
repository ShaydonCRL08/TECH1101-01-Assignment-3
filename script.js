let cart = [];
let units = 1;

let products = [
    {name: "Apple", price: 1.00},
    {name: "Bread", price: 3.00},
    {name: "Milk", price: 5.00}
];

function updateLists() {
    let productList = DocumentFragment.getElementById("productList");
    let changeList = DocumentFragment.getElementById("changeList");


}

function addProduct() {
    let name = document.getElementById("productName").value;
    let price = Number(document.getElementById("productPrice").value);

    if (name === "" || price <= 0) {
        alert("Enter a product name and a price.");
        return;
    }

    products.push({ name: name, price: price})

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    updateList();
}

function changePrice() {
    if (products.length === 0) {
        alert("Add a product first.")
        return;
    }

    let productNumber = document.getElementById("changeList").value;
    let price = number(document.getElementById("newPrice").value)

    if (price <= 0) {
        alert("enter a price greater than zero.");
        return;
    }

    products[productNumber].price = price;
    document.getElementById("newPrice").value = "";
    updateList();
}

function setUnits(number) {
    units = number;
    document.getElementById("units").textContent = units;
    return;
}

function newTransaction() {
    cart = [];
    showCart();
    setUnits(1);
    document.getElementById("receipt").textContent = "No receipt yet.";
}