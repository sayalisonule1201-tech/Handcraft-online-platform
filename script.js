/* -----------------------------------------
   HERO IMAGE SLIDER
----------------------------------------- */
let slideIndex = 0;
let heroImages = [
    "https://images.unsplash.com/photo-1550684376-efcbd6e3f031",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    "https://images.unsplash.com/photo-1604937455095-ef34c08a1e3d"
];

function changeHeroImage() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    hero.style.background = `
        linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
        url("${heroImages[slideIndex]}") center/cover
    `;

    slideIndex = (slideIndex + 1) % heroImages.length;
}

setInterval(changeHeroImage, 4000);
changeHeroImage();



/* -----------------------------------------
   SEARCH FILTER SYSTEM
----------------------------------------- */
function setupSearchFilter() {
    const searchInput = document.getElementById("search");
    const cards = document.querySelectorAll(".product-card");

    if (!searchInput) return;

    searchInput.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();

        cards.forEach(card => {
            let title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

setupSearchFilter();



/* -----------------------------------------
   SHOPPING CART SYSTEM
----------------------------------------- */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productName, price) {
    cart.push({ name: productName, price: price });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(productName + " added to cart!");
}

/* Load cart items into cart.html */
function updateCartDisplay() {
    const cartContainer = document.getElementById("cartItems");
    const totalDisplay = document.getElementById("cartTotal");

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <button class="remove-btn" onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalDisplay.textContent = `₹${total}`;
}
