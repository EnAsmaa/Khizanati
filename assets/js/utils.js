"use strict"
const productsContainer = document.getElementById("productsContainer");
const positionedItems = document.getElementById("positionedItems");
const view = document.querySelector(".view");

// helper: normalize cart items so each has quantity >= 1
function normalizeCart(arr) {
    return (arr || []).map(item => ({ ...item, quantity: item.quantity || 1 }));
}

// load cart from localStorage into local var
let cartProducts = normalizeCart(JSON.parse(localStorage.getItem("cart")) || []);

// sync helper (call this when you want to reload from storage)
function syncCartFromStorage() {
    cartProducts = normalizeCart(JSON.parse(localStorage.getItem("cart")) || []);
}

// render products (cart page)
function renderProducts() {
    // ensure using the latest cartProducts
    const list = cartProducts;
    if (!productsContainer) return;

    const productsHtml = list.map(el => `
        <div class="col-md-6">
            <div class="content shadow d-flex justify-content-between rounded border p-3">
                <img src="${el.image}" alt="product image" class="w-25">
                <div class="w-75 ps-4">
                    <h5 class="fs-6 text-capitalize">${el.title.split(' ').slice(0,2).join(' ').toLowerCase()}</h5>
                    <p class="mb-2">Category: ${el.category.split('-').slice(0,3).join(' ')}</p>
                    <p>Price: $${el.price}</p>
                    <div class="content-bottom d-flex gap-2">
                        <i class="fa-solid fa-minus border rounded px-4 py-1 minus d-flex align-items-center justify-content-center" data-id="${el.id}"></i>
                        <span class="pt-1 fw-bold">${el.quantity}</span>
                        <i class="fa-solid fa-plus border rounded px-4 py-1 plus d-flex align-items-center justify-content-center" data-id="${el.id}"></i>
                        <button class="btn ms-3 removeCartBtn btn-danger" data-id="${el.id}">Remove from cart</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    productsContainer.innerHTML = productsHtml || '<p class="text-muted">Cart is empty</p>';
}
window.renderProducts = renderProducts;

// render mini dropdown (positioned list)
// if `list` passed -> use it and update internal cartProducts, otherwise read from storage
function renderPositionProducts(list) {
    if (list) {
        cartProducts = normalizeCart(list);
    } else {
        syncCartFromStorage();
    }

    if (!positionedItems) return;

    if (cartProducts.length === 0) {
        positionedItems.innerHTML = '<div class="px-3 py-2 text-muted">Cart is empty</div>';
        return;
    }

    positionedItems.innerHTML = cartProducts.map(el => `
        <div class="mini-item content d-flex align-items-start gap-2 mb-2  rounded p-3">
            <div class="mini-body w-100">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="mb-2 fs-6 text-capitalize">${el.title.split(' ').slice(0,2).join(' ')}</h6>
                        <div class="mt-1">Price: $${el.price}</div>
                    </div>
                    <div class="text-end">
                        <div class="d-flex align-items-center gap-1">
                            <i class="fa-solid fa-minus minus btn-sm p-2 px-4 rounded bg-light d-flex align-items-center justify-content-center" data-id="${el.id}" style="cursor:pointer;"></i>
                            <span class="px-2 fw-bold">${el.quantity}</span>
                            <i class="fa-solid fa-plus plus btn-sm p-2 px-4 rounded bg-light  d-flex align-items-center justify-content-center" data-id="${el.id}" style="cursor:pointer;"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderPositionProducts = renderPositionProducts;

// central handler for clicks in cart area or mini dropdown
function handleCartClick(e) {
    // find which actionable element (plus/minus/remove) was clicked
    const plusEl = e.target.closest('.plus');
    const minusEl = e.target.closest('.minus');
    const removeBtn = e.target.closest('.removeCartBtn');

    // nothing actionable clicked
    if (!plusEl && !minusEl && !removeBtn) return;

    // whichever has data-id, use it (prefer the actual clicked element's dataset)
    const clicked = plusEl || minusEl || removeBtn;
    if (!clicked) return;
    const idAttr = clicked.dataset && clicked.dataset.id;
    const productId = idAttr ? Number(idAttr) : NaN;
    if (!Number.isFinite(productId)) {
        console.warn('No valid product id found for clicked element', clicked);
        return;
    }

    // always re-sync with storage at start to avoid stale state
    syncCartFromStorage();

    if (plusEl) {
        cartProducts = cartProducts.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item);
        console.log(`+ : ${productId}`, cartProducts);
    } else if (minusEl) {
        cartProducts = cartProducts.map(item => {
            if (item.id !== productId) return item;
            const newQ = (item.quantity || 1) - 1;
            return { ...item, quantity: newQ > 0 ? newQ : 0 };
        })
        // remove any with quantity 0
        cartProducts = cartProducts.filter(item => item.quantity > 0);
        console.log(`- : ${productId}`, cartProducts);
    } else if (removeBtn) {
        cartProducts = cartProducts.filter(item => item.id !== productId);
        console.log(`remove : ${productId}`, cartProducts);
    }

    // persist and update counter
    localStorage.setItem('cart', JSON.stringify(cartProducts));
    const totalQuantity = cartProducts.reduce((s, it) => s + (it.quantity || 0), 0);
    localStorage.setItem('counter', totalQuantity);

    // re-render everything
    renderProducts();
    renderPositionProducts(cartProducts);
    calculate();
    if (window.updateCounter) window.updateCounter(totalQuantity);
}

// attach listeners safely (only if elements exist)
if (productsContainer) productsContainer.addEventListener('click', handleCartClick);
if (positionedItems) positionedItems.addEventListener('click', handleCartClick);

// toggle dropdown
document.querySelector('header')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('cartList')) {
        positionedItems?.parentElement?.classList.toggle('d-none');
    }
});

// redirect to products.html
view?.addEventListener('click', () => { window.location = 'products.html'; });

// calculate total price
function calculate() {
    try {
        const totalPrice = cartProducts.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
        const el = document.querySelector('h4 span');
        if (el) el.innerText = Math.abs(totalPrice).toFixed(2);
    } catch (err) {
        console.error(err);
    }
}
window.calculate = calculate;

// initial render
renderProducts();
renderPositionProducts(cartProducts);
calculate();

// expose cart for debugging
window.__debugCartProducts = () => cartProducts;
