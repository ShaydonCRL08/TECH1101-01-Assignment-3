let products = [
  { name: "Apple", price: 1.00 },
  { name: "Bread", price: 2.50 },
  { name: "Milk", price: 3.00 }
];

let cart = [];
let units = 1;

function updateLists() {
  let productList = document.getElementById("productList");
  let changeList = document.getElementById("changeList");

  productList.innerHTML = "";
  changeList.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    let productOption = document.createElement("option");
    productOption.value = i;
    productOption.textContent =
      products[i].name + " - $" + products[i].price.toFixed(2);
    productList.appendChild(productOption);

    let changeOption = document.createElement("option");
    changeOption.value = i;
    changeOption.textContent = products[i].name;
    changeList.appendChild(changeOption);
  }
}

function addProduct() {
  let name = document.getElementById("productName").value;
  let price = Number(document.getElementById("productPrice").value);

  if (name === "" || price <= 0) {
    alert("Enter a product name and a price.");
    return;
  }

  products.push({ name: name, price: price });

  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";

  updateLists();
}

function changePrice() {
  if (products.length === 0) {
    alert("Add a product first.");
    return;
  }

  let productNumber = document.getElementById("changeList").value;
  let price = Number(document.getElementById("newPrice").value);

  if (price <= 0) {
    alert("Enter a price greater than zero.");
    return;
  }

  products[productNumber].price = price;
  document.getElementById("newPrice").value = "";

  updateLists();
}

function setUnits(number) {
  units = number;
  document.getElementById("units").textContent = units;
}

function addToCart() {
  if (products.length === 0) {
    alert("Add a product first.");
    return;
  }

  let productNumber = document.getElementById("productList").value;

  cart.push({
    name: products[productNumber].name,
    price: products[productNumber].price,
    units: units
  });

  showCart();
  setUnits(1);
}

function showCart() {
  let cartText = "";

  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].units;
    cartText += cart[i].name + " x " + cart[i].units;
    cartText += " = $" + itemTotal.toFixed(2) + "<br>";
  }

  document.getElementById("cart").innerHTML = cartText;
}

function pay() {
  if (cart.length === 0) {
    alert("The cart is empty.");
    return;
  }

  let subtotal = 0;
  let receiptText = "Receipt\n" + new Date().toLocaleString() + "\n\n";

  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].units;
    subtotal += itemTotal;

    receiptText += cart[i].name + "\n";
    receiptText += cart[i].units + " x $" + cart[i].price.toFixed(2);
    receiptText += " = $" + itemTotal.toFixed(2) + "\n";
  }

  let tax = subtotal * 0.05;
  let total = subtotal + tax;

  receiptText += "\nSubtotal: $" + subtotal.toFixed(2);
  receiptText += "\nTax (5%): $" + tax.toFixed(2);
  receiptText += "\nTotal: $" + total.toFixed(2);

  document.getElementById("receipt").textContent = receiptText;
}

function newTransaction() {
  cart = [];
  showCart();
  setUnits(1);
  document.getElementById("receipt").textContent = "No receipt yet.";
}

updateLists();