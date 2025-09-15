"use strict";
try {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const select = document.getElementById("select");
    const rowData = document.getElementById('rowData');

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.map(item => ({ ...item, quantity: item.quantity || 1 }));

    let favorite = JSON.parse(localStorage.getItem("favorites")) || [];
    let allProducts = [];

    // fetch products
    async function getData() {
        let res = await fetch('https://fakestoreapi.com/products');
        let data = await res.json();
        allProducts = data;
        displayProducts(allProducts);
    }
    getData();

    // display products in rowData
    function displayProducts(products) {
        let arr = products.map((el) => {
            let inCart = cart.find(item => item.id === el.id);
            let inFav = favorite.find(item => item.id === el.id);
            return `              
            <div class="col-md-4 col-lg-3">
                <div class="col-content shadow rounded border px-3 pt-1">
                    <img src="${el.image}" alt="product image">
                    <div class=" my-4">
                        <div class="width-fit mx-auto">
                            <h5 class="fs-6 text-capitalize">
                                ${el.title.split(' ').slice(0,2).join(' ').toLowerCase()}
                            </h5>
                            <p>Price: $${el.price} </p>
                            <p>Category: ${el.category.split('-').slice(0,3).join(' ')}</p>
                            <div class="d-flex align-items-center gap-5 pt-2 justify-content-center ">
                                <i class="fa-solid fa-heart fs-5 loveIcon ${inFav ? "text-danger" : ""}" 
                                    data-id="${el.id}"></i>
                                <button class="text-decoration-none btn addCartBtn ${inCart ? "btn-danger" : "btn-primary"}" 
                                        data-id="${el.id}">
                                        ${inCart ? "Remove from cart" : "Add To Cart"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join('');
        rowData.innerHTML = arr;
    }

    // search options
    let option = "title";
    select?.addEventListener('change', function () {
        option = this.value;
    });

    // search
    function searchData(term) {
        let searchedProducts = allProducts.filter((el) => {
            return el[option]
                .toString()
                .toLowerCase()
                .includes(term.trim().toLowerCase());
        });
        displayProducts(searchedProducts);
    }
    searchBtn?.addEventListener('click', () => {
        searchData(searchInput.value);
    });
    searchInput?.addEventListener('input', () => {
        searchData(searchInput.value);
    });

    // delegation for add to cart + favorite
    rowData.addEventListener('click', (e) => {
        const productId = Number(e.target.dataset.id);
        if (!productId) return;

        // favorite toggle
        if (e.target.classList.contains("loveIcon")) {
            if (!localStorage.getItem("loginState")) {
                window.location = "login.html";
                return;
            }
            const exist = favorite.find(item => item.id === productId);
            if (exist) {
                e.target.classList.remove("text-danger");
                favorite = favorite.filter(item => item.id !== productId);
            } else {
                const clickedProduct = allProducts.find(item => item.id === productId);
                favorite.push(clickedProduct);
                e.target.classList.add("text-danger");
            }
            localStorage.setItem("favorites", JSON.stringify(favorite));
        }

        // cart toggle
        if (e.target.classList.contains("addCartBtn")) {
            let productCounter = Number(localStorage.getItem("counter") || 0);

            if (!localStorage.getItem("loginState")) {
                window.location = "login.html";
                return;
            }
            const exists = cart.find(item => item.id === productId);

            if (exists) {
                // remove
                e.target.innerText = "Add to Cart";
                e.target.classList.remove("btn-danger");
                e.target.classList.add("btn-primary");
                cart = cart.filter(item => item.id !== productId);
            } else {
                // add
                const addedProduct = allProducts.find(item => item.id === productId);
                cart.push({ ...addedProduct, quantity: 1 });
                e.target.innerText = "Remove from Cart";
                e.target.classList.remove("btn-primary");
                e.target.classList.add("btn-danger");
                e.target.classList.add("px-2");
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            // ✅ تحديث الـ mini dropdown و counter و السعر
            renderPositionProducts(cart);
            renderProducts();
            calculate();

            const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
            localStorage.setItem("counter", totalQuantity);
            if (window.updateCounter) {
                window.updateCounter(totalQuantity);
            }
        }
    });
}
catch (err) {
    console.log(err);
}
