const name = document.getElementById('nom')
const email = document.getElementById('mail')
const password = document.getElementById('pass')
const btnSend = document.getElementById('btnSend')

btnSend.addEventListener("click",function() {
    if(name.value === "" || password.value === "" || email.value==="" )
    {
        alert("Please fill in all fields.");
    }
    else if(!email.value.includes("@"))
    {
        alert("Please enter a valid email address")
    }
    else
    {
        alert(name.value + "" +password.value+ "" + email.value)
    }

});