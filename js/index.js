document.addEventListener("DOMContentLoaded", () => {
    
    const signupForm = document.getElementById("signupForm");
    const signinForm = document.getElementById("signinForm");
    const passwordToggles = document.querySelectorAll(".password-toggle");

    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener("click", function () {
            const inputGroup = this.closest(".input-group");
            const passwordInput = inputGroup.querySelector(".togglable-password");
            const icon = this.querySelector("i");

            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                icon.classList.remove("bi-eye");
                icon.classList.add("bi-eye-slash");
            } else {
                passwordInput.type = "password";
                icon.classList.remove("bi-eye-slash");
                icon.classList.add("bi-eye");
            }
        });
    });


    function displayValidationError(inputElement, errorElement, message) {
        if (message) {
            inputElement.classList.add("is-invalid");
            inputElement.classList.remove("is-valid");
            errorElement.textContent = message;
        } else {
            inputElement.classList.remove("is-invalid");
            inputElement.classList.add("is-valid");
            errorElement.textContent = "";
        }
    }

    
    const validationRules = {
        email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        phone: (val) => /^\d{10}$/.test(val),
        alphabetOnly: (val) => /^[A-Za-z\s]+$/.test(val),
        passwordComplexity: (val) => val.length >= 8 && /[A-Za-z]/.test(val) && /\d/.test(val)
    };


    if (signupForm) {
        const fields = {
            name: { input: document.getElementById("fullName"), err: document.getElementById("fullNameError") },
            email: { input: document.getElementById("signupEmail"), err: document.getElementById("signupEmailError") },
            phone: { input: document.getElementById("phone"), err: document.getElementById("phoneError") },
            location: { input: document.getElementById("location"), err: document.getElementById("locationError") },
            pass: { input: document.getElementById("signupPassword"), err: document.getElementById("signupPasswordError") },
            confirmPass: { input: document.getElementById("confirmPassword"), err: document.getElementById("confirmPasswordError") }
        };

        const validateSignupForm = () => {
            let isValid = true;

            
            if (!fields.name.input.value.trim()) {
                displayValidationError(fields.name.input, fields.name.err, "Full Name is required.");
                isValid = false;
            } else {
                displayValidationError(fields.name.input, fields.name.err, "");
            }

            
            if (!validationRules.email(fields.email.input.value.trim())) {
                displayValidationError(fields.email.input, fields.email.err, "Please enter a valid email standard format (e.g., example@mail.com).");
                isValid = false;
            } else {
                displayValidationError(fields.email.input, fields.email.err, "");
            }

            
            if (!validationRules.phone(fields.phone.input.value.trim())) {
                displayValidationError(fields.phone.input, fields.phone.err, "Phone number must be exactly 10 base digits.");
                isValid = false;
            } else {
                displayValidationError(fields.phone.input, fields.phone.err, "");
            }

            
            if (!validationRules.alphabetOnly(fields.location.input.value.trim())) {
                displayValidationError(fields.location.input, fields.location.err, "Location/City must contain only alphabets.");
                isValid = false;
            } else {
                displayValidationError(fields.location.input, fields.location.err, "");
            }

            
            if (!validationRules.passwordComplexity(fields.pass.input.value)) {
                displayValidationError(fields.pass.input, fields.pass.err, "Password must be at least 8 characters long, containing both letters and numbers.");
                isValid = false;
            } else {
                displayValidationError(fields.pass.input, fields.pass.err, "");
            }

        
            if (fields.pass.input.value !== fields.confirmPass.input.value || !fields.confirmPass.input.value) {
                displayValidationError(fields.confirmPass.input, fields.confirmPass.err, "Passwords do not match.");
                isValid = false;
            } else {
                displayValidationError(fields.confirmPass.input, fields.confirmPass.err, "");
            }

            return isValid;
        };

    
        Object.values(fields).forEach(obj => {
            obj.input.addEventListener("input", () => {
                validateSignupForm();
            });
        });

        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (validateSignupForm()) {
            
                const userData = {
                    name: fields.name.input.value.trim(),
                    email: fields.email.input.value.trim().toLowerCase(),
                    phone: fields.phone.input.value.trim(),
                    location: fields.location.input.value.trim(),
                    password: fields.pass.input.value
                };
                
                localStorage.setItem("registeredUser", JSON.stringify(userData));
                alert("Registration Successful! Redirecting to Sign In page...");
                window.location.href = "SignIn.html";
            }
        });
    }

    
    if (signinForm) {
        const loginEmail = document.getElementById("signinEmail");
        const loginEmailErr = document.getElementById("signinEmailError");
        const loginPass = document.getElementById("signinPassword");
        const loginPassErr = document.getElementById("signinPasswordError");
        const globalFeedback = document.getElementById("globalAuthFeedback");

        const validateSigninForm = () => {
            let isValid = true;

            if (!validationRules.email(loginEmail.value.trim())) {
                displayValidationError(loginEmail, loginEmailErr, "Please enter a valid structural email format.");
                isValid = false;
            } else {
                displayValidationError(loginEmail, loginEmailErr, "");
            }

            if (!loginPass.value) {
                displayValidationError(loginPass, loginPassErr, "Password field cannot be blank.");
                isValid = false;
            } else {
                displayValidationError(loginPass, loginPassErr, "");
            }

            return isValid;
        };

        signinForm.addEventListener("submit", (e) => {
            e.preventDefault();
            globalFeedback.classList.add("d-none"); 

            if (validateSigninForm()) {
                const storedData = localStorage.getItem("registeredUser");
                
                if (!storedData) {
                    globalFeedback.className = "alert alert-danger";
                    globalFeedback.textContent = "No registered user found. Please Sign Up first.";
                    globalFeedback.classList.remove("d-none");
                    return;
                }

                const user = JSON.parse(storedData);
                const inputEmail = loginEmail.value.trim().toLowerCase();
                const inputPassword = loginPass.value;

            
                if (inputEmail === user.email && inputPassword === user.password) {
                    globalFeedback.className = "alert alert-success";
                    globalFeedback.textContent = "Authentication verified successfully! Directing you to your dashboard...";
                    globalFeedback.classList.remove("d-none");
                    
                    setTimeout(() => {
                        window.location.href = "travelapp.html";
                    }, 1500);
                } else {
                    globalFeedback.className = "alert alert-danger";
                    globalFeedback.textContent = "Invalid email credentials or password mismatch.";
                    globalFeedback.classList.remove("d-none");
                    displayValidationError(loginEmail, loginEmailErr, "Check credentials");
                    displayValidationError(loginPass, loginPassErr, "Check credentials");
                }
            }
        });
    }
});