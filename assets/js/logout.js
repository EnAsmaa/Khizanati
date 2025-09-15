"use strict"
try {
    const ul = document.querySelector('.navbar-nav');

    if (localStorage.getItem("loginState")) {
        const savedName = JSON.parse(localStorage.getItem('userData')).firstName;
        ul.parentElement.innerHTML = `
            <ul class="navbar-nav ms-md-auto flex-row gap-4">
                <li class="nav-item d-flex justify-content-between align-items-center ">
                    <p class=" mb-0 me-3">Hello, ${savedName}</p>
                    <i class="fa-solid fa-cart-shopping mt-2 cartList"></i>
                    <p id="cartCounter" class="text-danger">${localStorage.getItem("counter") || 0}</p>
                </li>
                <li class="nav-item">
                    <button class=" btn btn-outline-danger " onclick="logOut()">Logout</button>
                </li>
            </ul> `;
    }


    function updateCounter(value) {
        const counterEl = document.getElementById("cartCounter");
        if (counterEl) counterEl.textContent = value;
    }

    // logOut
    function logOut() {
        localStorage.removeItem("userData");
        localStorage.removeItem("loginState");
        localStorage.removeItem("counter");
        localStorage.removeItem("cart");
        localStorage.removeItem("favorites");
        window.location = "index.html";
    }
    window.logOut = logOut;
    window.updateCounter = updateCounter; 

} catch (err) {
    console.log(err);
}
