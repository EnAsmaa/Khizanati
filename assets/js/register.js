"use strict"
try{
    const firstNameInput = document.getElementById("firstNameInput");
    const lastNameInput = document.getElementById("lastNameInput");
    const inputEmail = document.getElementById("inputEmail");
    const inputPassword = document.getElementById("inputPassword");
    const registerBtn = document.getElementById("registerBtn");
    
    function saveData()
    {
        if(validation(firstNameInput) && validation(lastNameInput) && validation(inputPassword) && validation(inputEmail))
        {
            let user = {
                firstName:firstNameInput.value,
                lastName:lastNameInput.value,
                email:inputEmail.value,
                password:inputPassword.value
            }
            
            localStorage.setItem("userData",JSON.stringify(user));
            showAlert("Account Created Successfully","success");
            return true;
            
        }
        else
        {
            showAlert("Fail to create an account","danger");
            return false;
        }
        
    }
    registerBtn.addEventListener('click',(e)=>{
        e.preventDefault();
        if(saveData())
        {
            resetForm();
            setTimeout(()=>{
                window.location="login.html";
            },2000);
        }
    });

// validation inputs
    function validation(input)
    {
        let regex = {
            firstNameInput:/^[a-z,.'-]+$/i,
            lastNameInput:/^[a-z,.'-]+$/i,
            inputEmail:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            inputPassword:/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/
        }
        if(!regex[input.id].test(input.value.trim()))
        {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
            return false;
        }
        else
        {
            input.classList.add('is-valid');
            input.classList.remove('is-invalid');
            return true;
        }
        
    }
    firstNameInput.addEventListener('input',()=>{
        validation(firstNameInput);
    })
    lastNameInput.addEventListener('input',()=>{
        validation(lastNameInput);
    })
    inputEmail.addEventListener('input',()=>{
        validation(inputEmail);
    })
    inputPassword.addEventListener('input',()=>{
        validation(inputPassword);
    })
// reset form
    function resetForm()
    {
        firstNameInput.value = "";
        lastNameInput.value = "";
        inputPassword.value = "";
        inputEmail.value = "";
        [firstNameInput, lastNameInput, inputPassword, inputEmail].forEach((el)=>{
            el.classList.remove("is-valid","is-invalid");
        })
    }
// alert message

    function showAlert(message, type = "success") {
        const alertBox = document.getElementById("alertBox");
        alertBox.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show py-4 " role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        alertBox.style.opacity="1";
        setTimeout(() => {
            alertBox.style.opacity="0";
            setTimeout(() => {
                alertBox.innerHTML = "";
            }, 1000);
        }, 3000);
    }

}
catch(err)
{
    console.log(err);
}