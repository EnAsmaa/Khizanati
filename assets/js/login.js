"use strict"
try{
    const inputEmail = document.getElementById("inputEmail");
    const inputPassword = document.getElementById("inputPassword");
    const loginBtn = document.getElementById("loginBtn");

    function login()
    {
        const savedEmail =JSON.parse( localStorage.getItem('userData')).email;
        const savedPass =JSON.parse( localStorage.getItem('userData')).password;
        let isLogin=true;
        if(inputEmail.value===savedEmail && inputPassword.value===savedPass)
        {
            [inputEmail, inputPassword].forEach((el)=>{
                el.classList.add('is-valid');
                el.classList.remove('is-invalid');
            })
            localStorage.setItem("loginState",`${isLogin}`);
            return true;
        }
        else
        {
            isLogin=false;
            return false
        }
    }
    loginBtn.addEventListener('click',(e)=>{
        e.preventDefault();
        if(login())
        {
            setTimeout(()=>{
                window.location="index.html";
            },1000);
            [inputEmail, inputPassword].forEach((el)=>{
                el.classList.add('is-valid');
                el.classList.remove('is-invalid');
            })
        }
        else
        {
            [inputEmail, inputPassword].forEach((el)=>{
                el.classList.add('is-invalid');
                el.classList.remove('is-valid');
            })
        }
    })
}
catch(err)
{
    console.log(err);
    
}

