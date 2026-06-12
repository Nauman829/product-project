// =========================
// STICKY NAVBAR
// =========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 100){
        navbar.classList.add("sticky");
    }else{
        navbar.classList.remove("sticky");
    }

});

const menuToggle =
document.querySelector(".menu-toggle");

const menu =
document.querySelector(".menu");

menuToggle.addEventListener("click",()=>{

    menu.classList.toggle("active");

});

// =========================
// PRODUCT DETAILS PAGE
// =========================

function openProduct(id, api){

    window.location.href =
    `product.html?id=${id}&api=${api}`;

}

// =========================
// FIRST PRODUCT SECTION
// =========================

function openProduct(id, api){

    window.location.href =
    `product.html?id=${id}&api=${api}`;

}

// =========================
// FIRST PRODUCT SECTION
// FAKESTORE API
// =========================

async function loadProducts(){

    const response = await fetch(
        "https://fakestoreapi.com/products/category/men's%20clothing"
    );

    const products = await response.json();

    const container =
    document.getElementById("products-container");

    if(!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

        <div class="product-card"
             onclick="openProduct(${product.id}, 'fake')">

            <div class="product-image">

                <img src="${product.image}" alt="">

            </div>

            <div class="product-info">

                <h3>${product.title}</h3>

                <h4>$${product.price}</h4>

            </div>

        </div>

        `;

    });

}

// =========================
// NEW ARRIVALS
// DUMMY JSON API
// =========================

async function loadNewProducts(){

    const response = await fetch(
        "https://dummyjson.com/products/category/mens-shirts"
    );

    const data = await response.json();

    const products = data.products;

    const container =
    document.getElementById("new-products-container");

    if(!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

        <div class="product-card"
             onclick="openProduct(${product.id}, 'dummy')">

            <div class="product-image">

                <img src="${product.thumbnail}" alt="">

            </div>

            <div class="product-info">

                <h3>${product.title}</h3>

                <h4>$${product.price}</h4>

            </div>

        </div>

        `;

    });

}
// =========================
// PROMO SECTION
// =========================

async function loadPromoProducts(){

    const response = await fetch(
        "https://fakestoreapi.com/products/category/men's%20clothing"
    );

    const products = await response.json();

    const container =
    document.getElementById("promo-products");

    if(!container) return;

    container.innerHTML = "";

    products.slice(2,4).forEach((product,index)=>{

        container.innerHTML += `

        <div class="promo-box"
             onclick="openProduct(${product.id})">

            <div class="promo-image">

                <img src="${product.image}" alt="">

            </div>

            <div class="promo-content">

                <span>New Arrival</span>

                <h2>${product.title.substring(0,15)}</h2>

                <h3>$${product.price}</h3>

                ${
                    index === 0
                    ?
                    `
                    <div class="promo-icons">

                        <a href="#">
                            <i class="fa-solid fa-cart-shopping"></i>
                        </a>

                        <a href="#">
                            <i class="fa-regular fa-heart"></i>
                        </a>

                        <a href="#">
                            <i class="fa-regular fa-eye"></i>
                        </a>

                        <a href="#">
                            <i class="fa-solid fa-arrow-right-arrow-left"></i>
                        </a>

                    </div>
                    `
                    :
                    `
                    <p>
                        ${product.description.substring(0,120)}...
                    </p>

                    <a href="#" class="shop-btn">
                        SHOP NOW
                    </a>
                    `
                }

            </div>

        </div>

        `;

    });

}

// =========================
// LOAD SECTIONS
// =========================

loadProducts();
loadNewProducts();
loadPromoProducts();

const footer = document.getElementById("footer");

const infoLinks = [
  "My Account",
  "Order History",
  "Wishlist",
  "Returns",
  "Private Policy",
  "Site Map"
];

const socialIcons = [
  "fa-facebook-f",
  "fa-linkedin-in",
  "fa-pinterest-p",
  "fa-google",
  "fa-twitter"
];

const instagramImages = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=200",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=200",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200"
];

footer.innerHTML = `

<div class="footer-top">

    <div class="footer-col">

        <h2>CONTACT US</h2>

        <div class="contact-item">
            <div class="icon-box">
                <i class="fa-solid fa-location-dot"></i>
            </div>

            <div>
                Address: Your address goes here
            </div>
        </div>

        <div class="contact-item">
            <div class="icon-box">
                <i class="fa-solid fa-envelope"></i>
            </div>

            <div>
                demo@example.com<br>
                info@example.com
            </div>
        </div>

        <div class="contact-item">
            <div class="icon-box">
                <i class="fa-solid fa-phone"></i>
            </div>

            <div>
                01234567890<br>
                01234567890
            </div>
        </div>

    </div>

    <div class="footer-col">

        <h2>INFORMATION</h2>

        <ul class="footer-links">

            ${infoLinks.map(link => `
                <li><a href="#">${link}</a></li>
            `).join("")}

        </ul>

    </div>

    <div class="footer-col">

        <h2>INSTAGRAM</h2>

        <div class="instagram-grid">

            ${instagramImages.map(img => `
                <img src="${img}">
            `).join("")}

        </div>

    </div>

    <div class="footer-col">

        <h2>GET NEWSLETTERS</h2>

        <div class="newsletter">

            <input
            type="email"
            placeholder="Type Your Email hear">

            <button>
                <i class="fa-solid fa-arrow-right"></i>
            </button>

        </div>

        <h3>SOCIAL NETWORK</h3>

        <div class="social-icons">

            ${socialIcons.map(icon => `
                <a href="#">
                    <i class="fab ${icon}"></i>
                </a>
            `).join("")}

        </div>

    </div>

</div>

<div class="footer-bottom">

    <p>
        © 2022 Clothing. Made with ❤️ by CodeCarnival
    </p>

</div>

`;