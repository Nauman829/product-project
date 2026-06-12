const params = new URLSearchParams(window.location.search);

const productId = params.get("id");
const api = params.get("api");

async function loadProduct(){

    if(!productId){

        document.getElementById("product-detail").innerHTML =
        "<h1>Product Not Found</h1>";

        return;
    }

    try{

        let product;
        let image;

        if(api === "dummy"){

            const response = await fetch(
                `https://dummyjson.com/products/${productId}`
            );

            product = await response.json();

            image = product.thumbnail;

        }else{

            const response = await fetch(
                `https://fakestoreapi.com/products/${productId}`
            );

            product = await response.json();

            image = product.image;

        }

        document.getElementById("product-detail").innerHTML = `

        <div class="product-page">

            <div class="product-left">

                <img src="${image}" alt="">

            </div>

            <div class="product-right">

                <h1>${product.title}</h1>

                <div class="product-price">
                    $${product.price}
                </div>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-buttons">

                    <button class="cart-btn">
                        Add To Cart
                    </button>

                    <button class="buy-btn">
                        Buy Now
                    </button>

                </div>

            </div>

        </div>

        `;

    }catch(error){

        console.log(error);

    }

}

loadProduct();