document.addEventListener("DOMContentLoaded", function(){
    const signupForm = document.querySelector("form");
    const inputEmail = document.getElementById("exampleInputEmail1");
    const inputPhone = document.getElementById("phone");

    signupForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const email = inputEmail.value;
        const phone = inputPhone.value;
        try{
            const response = await fetch("/api/send-otp",{
                method: "POST",
                headers:{"Content-type": "application/json"},
                body: JSON.stringify({email: email, phone: phone})
            });
            if(response.ok){
                alert("Otp is send to your email address and phone number");
                const otp = prompt("Enter otp you received");

                const verifyresponse = await fetch("/api/verify-otp",{
                method: "POST",
                headers:{"Content-type": "application/json"},
                body: JSON.stringify({email: email, phone: phone})

                });

                if(verifyresponse.ok){
                    alert("Otp verified successfully! Signup completed");
                    signupForm().reset();
                }
                else{
                    alert("Invalid otp! please try again ");
                }
            }
            else{
                alert("Failed to send otp please check your details");
            }
        }
        catch(error){
            console.error("Error:", error);
            alert("Something went wrong while sending OTP!");
        }
        
    });

});