"use strict"
try
{

    const lovedContainer = document.getElementById("lovedContainer");
    let loveProducts = JSON.parse(localStorage.getItem("favorites"))||[];

//display loved products 
    function renderLovedProducts()
    {
        let products = loveProducts.map((el)=>{
            return `           
            <div class="col-md-4">
                <div class="content shadow rounded border p-3">
                    <img src="${el.image}" alt="product image">
                    <div class="pt-3 ps-5">
                        <h5 class="fs-6 text-capitalize">${el.title.split(' ').slice(0,2).join(' ').toLowerCase()}</h5>
                        <p class="mb-2">Category: ${el.category.split('-').slice(0,3).join(' ')}</p>
                        <p>Price: $${el.price} </p>
                        <i class="fa-solid fa-heart fs-5 loveIcon text-danger" data-id="${el.id}"></i>
                    </div>
                </div>
            </div>`
        }).join('');
        lovedContainer.innerHTML=products;
    }
    renderLovedProducts();


// loved items
lovedContainer.addEventListener('click',(e)=>{
    let productId=Number(e.target.dataset.id);
    if(!productId)return;

    if(e.target.classList.contains("loveIcon"))
    {
        loveProducts=loveProducts.filter(item=>item.id!==productId);
        localStorage.setItem("favorites",JSON.stringify(loveProducts));
        renderLovedProducts();
    }

})


}
catch(err)
{
    console.log(err);
    
}