// PRODUCTS DATA
const products = [
  {id:1, name:"Wireless Headset", price:15000, img:"images/Wireless Headset.avif"},
  {id:2, name:"Smart Watch", price:25000, img:"images/Smart Watch.jpeg"},
  {id:3, name:"Sneakers", price:18000, img:"images/Sneakers.jpeg"},
  {id:4, name:"Backpack", price:12000, img:"images/Backpack.webp"}
];

// Display products
const productList = document.getElementById("productList");
productList.innerHTML = products.map(p => `
  <div class="product">
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>₦${p.price.toLocaleString()}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  </div>
`).join("");

// CART SYSTEM
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartUI();

// Add to cart
function addToCart(id){
  const item = products.find(p => p.id === id);
  const cartItem = cart.find(c => c.id === id);

  if(cartItem){
    cartItem.qty += 1;
  } else {
    cart.push({...item, qty:1});
  }

  saveCart();
  updateCartUI();
}

// Save to localStorage
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI(){
  document.getElementById("cartCount").textContent = cart.reduce((sum,i)=>sum+i.qty,0);

  let cartHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    cartHTML += `
      <div class="cart-item">
        <span>${item.name} - ₦${item.price}</span>
        <div class="quantity-box">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  });

  document.getElementById("cartItems").innerHTML = cartHTML;
  document.getElementById("cartTotal").textContent = total.toLocaleString();
}

// Change quantity
function changeQty(id, delta){
  const cartItem = cart.find(c => c.id === id);
  if(!cartItem) return;

  cartItem.qty += delta;
  if(cartItem.qty <= 0){
    cart = cart.filter(c => c.id !== id);
  }

  saveCart();
  updateCartUI();
}

// Cart toggle
document.getElementById("cartBtn").onclick = () => {
  const cartBar = document.getElementById("cartSidebar");
  cartBar.style.right = cartBar.style.right === "0px" ? "-400px" : "0px";
};

// Checkout
function checkout(){
  const method = document.getElementById("paymentMethod").value;
  const cardNum = document.getElementById("cardNumber").value;

  if(method === "card" && cardNum.length < 6){
    alert("Please enter valid card number.");
    return;
  }

  if(cart.length === 0){
    alert("Your cart is empty!");
    return;
  }

  alert(`Order placed successfully! Payment method: ${method.toUpperCase()}`);
  cart = [];
  saveCart();
  updateCartUI();
}
