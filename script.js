// ========== SAMPLE PRODUCTS ==========
const products = [
    { id: 1, name: "iPhone 13", category: "phone", price: 800, img:"thai-nguyen-M32wJj7Q3UA-unsplash.jpg", specs: "128GB, 6GB RAM" },
    { id: 2, name: "Samsung S22", category: "phone", price: 760, img: "evgeny-opanasenko-ub3fujhZbsI-unsplash.jpg", specs: "128GB, 8GB RAM" },
    { id: 3, name: "MacBook Pro", category: "laptop", price: 2000, img: "dmitry-chernyshov-mP7aPSUm7aE-unsplash.jpg", specs: "M1 Chip, 16GB RAM" }
];

const offers = [
    { name: "MacBook Pro 10% OFF", price: "Save $200", img:"dmitry-chernyshov-mP7aPSUm7aE-unsplash.jpg" },
    { name: "Buy 1 Get 1 Free Case", price: "Limited Offer", img:"mnz-qAunQaxAY-M-unsplash.jpg" }
];

let cart = [];
// DISPLAY OFFERS
offers.forEach(o => {
    document.getElementById("offers").innerHTML += `
        <div class="col-md-6 mb-3">
            <div class="card p-2">
                <img src="${o.img}" class="img-fluid">
                <h5>${o.name}</h5>
                <p>${o.price}</p>
            </div>
        </div>
    `;
});
// DISPLAY PRODUCTS
function showProducts(list) {
    const box = document.getElementById("product-list");
    box.innerHTML = "";

    list.forEach(p => {
        box.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card product-card p-2">
                    <img src="${p.img}" onclick="openModal(${p.id})">
                    <h5>${p.name}</h5>
                    <p>$${p.price}</p>
                    <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        `;
    });
}
showProducts(products);

// ================= CATEGORY FILTER =================
document.querySelectorAll(".category-btn").forEach(btn => {
    btn.onclick = () => {
        const cat = btn.dataset.category;
        showProducts(products.filter(p => p.category === cat));
    };
});


// ================= SEARCH FILTER =================
document.getElementById("search").onkeyup = () => {
    let text = search.value.toLowerCase();
    let result = products.filter(p => p.name.toLowerCase().includes(text));
    showProducts(result);
};


// ================= ADD TO CART =================
function addToCart(id) {
    cart.push(id);
    document.getElementById("cart-count").innerHTML = cart.length;
    loadCart();
}
// ================= PRODUCT MODAL =================
function openModal(id) {
    let p = products.find(x => x.id === id);
    modal-img.src == p.img;
    modal-name.textContent == p.name;
    modal-price.textContent == "$" + p.price;
    modal-specs.textContent == p.specs;

    // modal-add.onclick = () => addToCart(id);

    new bootstrap.Modal(document.getElementById("productModal")).show();
}



// ================= CART SIDEBAR =================
document.querySelector(".cart-btn").onclick = () => {
    document.getElementById("cartSidebar").classList.add("active");
};

document.getElementById("closeCart").onclick = () => {
    document.getElementById("cartSidebar").classList.remove("active");
};
function loadCart() {
    let area = document.getElementById("cartItems");
    area.innerHTML = "";

    cart.forEach(id => {
        let p = products.find(x => x.id === id);
        area.innerHTML += `
            <div class="border p-2 mb-2">
                ${p.name} - $${p.price}
            </div>
        `;
    });
}


// ================= DARK MODE =================
document.getElementById("darkToggle").onclick = () => {
    document.body.classList.toggle("dark-mode");
};

// ================= NEWSLETTER =================
document.getElementById("subscribe").onclick = () => {
    let email = news-email.value;
      news-msg.textContent == email.includes("@") ? "Subscribed!" : "Enter a valid email";

};

// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
