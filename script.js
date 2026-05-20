const products = [
  { name: "Nasi Goreng", price: 15000 },
  { name: "Mie Ayam", price: 12000 },
  { name: "Es Teh", price: 5000 },
  { name: "Kopi Hitam", price: 7000 },
  { name: "Ayam Geprek", price: 18000 },
  { name: "Jus Jeruk", price: 10000 },
];

let cart = [];

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalElement = document.getElementById("total");
const paymentInput = document.getElementById("payment");
const changeElement = document.getElementById("change");

function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Rp ${product.price.toLocaleString()}</p>
    `;

    div.onclick = () => addToCart(product);

    productsContainer.appendChild(div);
  });
}

function addToCart(product) {
  const existing = cart.find((item) => item.name === product.name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      ...product,
      qty: 1,
    });
  }

  renderCart();
}

function renderCart() {
  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.qty;

    total += subtotal;

    const div = document.createElement("div");

    div.className = "cart-item";

    div.innerHTML = `

      <div style="flex:1;">
        <strong>${item.name}</strong>
        <br>
        Rp ${item.price.toLocaleString()}
      </div>

      <div style="
        display:flex;
        align-items:center;
        gap:8px;
      ">

        <button onclick="decreaseQty('${item.name}')"
          style="
            width:32px;
            height:32px;
            margin:0;
            padding:0;
          ">
          -
        </button>

        <strong>${item.qty}</strong>

        <button onclick="increaseQty('${item.name}')"
          style="
            width:32px;
            height:32px;
            margin:0;
            padding:0;
          ">
          +
        </button>

      </div>

    `;

    cartContainer.appendChild(div);
  });

  totalElement.innerText = total.toLocaleString();
  calculateChange();
}

function increaseQty(name) {
  const item = cart.find((i) => i.name === name);

  if (item) {
    item.qty += 1;
  }

  renderCart();
}

function decreaseQty(name) {
  const item = cart.find((i) => i.name === name);

  if (item) {
    item.qty -= 1;

    if (item.qty <= 0) {
      cart = cart.filter((i) => i.name !== name);
    }
  }

  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

paymentInput.addEventListener("input", calculateChange);

function calculateChange() {
  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const payment = Number(paymentInput.value);

  const change = payment - total;

  changeElement.innerText =
    "Kembalian: Rp " + (change > 0 ? change.toLocaleString() : 0);
}

async function payAndPrint() {
  if (cart.length === 0) {
    alert("Keranjang kosong");
    return;
  }

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const payment = Number(paymentInput.value);

  if (payment < total) {
    alert("Uang bayar kurang");

    return;
  }

  await saveTransaction();

  printReceipt();

  clearCart();

  paymentInput.value = "";

  calculateChange();
}

function generateReceipt() {
  const line = "--------------------------------\n";

  const items = cart
    .map((item) => {
      const subtotal = item.price * item.qty;

      const name = item.name.padEnd(16, " ");
      const qty = ("x" + item.qty).padStart(4, " ");
      const total = ("Rp " + subtotal.toLocaleString("id-ID")).padStart(
        12,
        " ",
      );

      return `${name}${qty}${total}\n`;
    })
    .join("");

  const totalAmount = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  let receipt = "";

  receipt += "\x1B\x40"; // initialize printer

  receipt += "\x1B\x61\x01"; // center
  receipt += "\x1B\x45\x01"; // bold ON

  receipt += "TOKO DIMAS\n";

  receipt += "\x1B\x45\x00"; // bold OFF

  receipt += "Jl. Mawar No. 10\n";
  receipt += "Telp: 0812-3456-7890\n";

  receipt += line;

  receipt += new Date().toLocaleString("id-ID") + "\n";

  receipt += line;

  receipt += "\x1B\x61\x00"; // left align

  receipt += "ITEM              QTY      TOTAL\n";

  receipt += line;

  receipt += items;

  receipt += line;

  receipt += "\x1B\x45\x01"; // bold ON

  receipt += "TOTAL".padEnd(16, " ");
  receipt += ("Rp " + totalAmount.toLocaleString("id-ID")).padStart(16, " ");
  receipt += "\n";

  receipt += "\x1B\x45\x00"; // bold OFF

  receipt += line;

  receipt += "\x1B\x61\x01"; // center

  const payment = Number(paymentInput.value);
  const change = payment - totalAmount;

  receipt += "\n";

  receipt += "BAYAR".padEnd(16, " ");
  receipt += ("Rp " + payment.toLocaleString("id-ID")).padStart(16, " ");
  receipt += "\n";

  receipt += "KEMBALI".padEnd(16, " ");
  receipt += ("Rp " + change.toLocaleString("id-ID")).padStart(16, " ");
  receipt += "\n";

  receipt += "TERIMA KASIH\n";
  receipt += "SELAMAT DATANG KEMBALI\n";

  receipt += "\n\n\n";

  return receipt;
}

function printReceipt() {
  if (cart.length === 0) {
    alert("Keranjang kosong");
    return;
  }

  const receipt = generateReceipt();

  const encoded = encodeURIComponent(receipt);

  location.href = `rawbt:${encoded}`;
}

async function saveTransaction() {
  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const payment = Number(paymentInput.value);

  const change = payment - total;

  const transactionData = {
    id: "TRX" + Date.now(),

    date: new Date().toLocaleString("id-ID"),

    total: total,

    payment: payment,

    change: change,

    items: cart,
  };

  await fetch(
    "https://script.google.com/macros/s/AKfycbw4-gJEhF0D93dd4uQkKVjQGnaJQNl7UPCcNBRDqybhL386N57HwxB7Y68pkubJ0MLlOw/exec",
    {
      method: "POST",

      body: JSON.stringify(transactionData),
    },
  );
}

renderProducts();
