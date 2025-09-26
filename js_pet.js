// Enhanced date/time display with better formatting
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    const dateTimeString = now.toLocaleDateString('en-US', options);
    const timeElement = document.getElementById("time");
    if (timeElement) {
        timeElement.innerHTML = `${dateTimeString}`;
    }
}

// Add smooth loading animation
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading"></div> Loading...';
    }
}

// Add success animation
function showSuccess(element, message) {
    if (element) {
        element.innerHTML = `✅ ${message}`;
        element.style.color = '#27ae60';
        element.style.background = '#f0fdf4';
        element.style.border = '1px solid #bbf7d0';
        element.style.padding = '10px';
        element.style.borderRadius = '8px';
        element.style.margin = '10px 0';
    }
}

// Add error animation
function showError(element, message) {
    if (element) {
        element.innerHTML = `❌ ${message}`;
        element.style.color = '#e74c3c';
        element.style.background = '#fdf2f2';
        element.style.border = '1px solid #fecaca';
        element.style.padding = '10px';
        element.style.borderRadius = '8px';
        element.style.margin = '10px 0';
    }
}

// Enhanced form validation with real-time feedback
function validateField(field, rules) {
    const value = field.value.trim();
    const errorElement = field.parentNode.querySelector('.field-error');
    
    for (const rule of rules) {
        if (!rule.test(value)) {
            if (errorElement) {
                errorElement.textContent = rule.message;
                errorElement.style.display = 'block';
            }
            field.style.borderColor = '#e74c3c';
            return false;
        }
    }
    
    if (errorElement) {
        errorElement.style.display = 'none';
    }
    field.style.borderColor = '#27ae60';
    return true;
}

// Add field error elements dynamically
function addFieldValidation(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (!input.parentNode.querySelector('.field-error')) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.style.color = '#e74c3c';
            errorDiv.style.fontSize = '0.9rem';
            errorDiv.style.marginTop = '5px';
            errorDiv.style.display = 'none';
            input.parentNode.appendChild(errorDiv);
        }
    });
}

// Local pets data (moved from server.js)
const allPets = [
    {
        img: "pages/pet1.jpg",
        name: "Buddy",
        breed: "German shepherd",
        age: 3,
        getsAlongWith: "Cat and Dog"
    },
    {
        img: "pages/pet2.jpg",
        name: "Mittens",
        breed: "Domestic Shorthair",
        age: 2,
        getsAlongWith: "Dog and Cat"
    }
];

// Pet button functionality
function addPetButtonListeners() {
    // Interested button
    document.querySelectorAll('.interested-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const petName = this.getAttribute('data-pet');
            showSuccess(this, `You're interested in ${petName}! We'll contact you soon.`);
            this.style.background = 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
            this.textContent = '✅ Interested!';
            this.disabled = true;
        });
    });
    
    // Contact button
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const petName = this.getAttribute('data-pet');
            alert(`Contact information for ${petName}:\n\nEmail: contact@adoptacatdog.com\nPhone: (555) 123-4567\n\nWe'll help you get in touch with the current owner!`);
        });
    });
    
    // Favorite button
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const petName = this.getAttribute('data-pet');
            const favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
            
            if (!favorites.includes(petName)) {
                favorites.push(petName);
                localStorage.setItem('favoritePets', JSON.stringify(favorites));
                showSuccess(this, `${petName} added to favorites!`);
                this.style.background = 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)';
                this.textContent = '⭐ Favorited!';
            } else {
                showError(this, `${petName} is already in your favorites!`);
            }
        });
    });
}

// Enhanced form validation rules
const validationRules = {
    username: [
        { test: (value) => value.length >= 3, message: 'Username must be at least 3 characters' },
        { test: (value) => /^[a-zA-Z0-9]+$/.test(value), message: 'Username must contain only letters and numbers' }
    ],
    password: [
        { test: (value) => value.length >= 4, message: 'Password must be at least 4 characters' },
        { test: (value) => /[a-zA-Z]/.test(value), message: 'Password must contain at least one letter' },
        { test: (value) => /[0-9]/.test(value), message: 'Password must contain at least one number' }
    ],
    email: [
        { test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), message: 'Please enter a valid email address' }
    ],
    required: [
        { test: (value) => value.length > 0, message: 'This field is required' }
    ]
};

// Load featured pets on home page
async function loadFeaturedPets() {
    const featuredPetsDiv = document.getElementById("featured-pets");
    if (!featuredPetsDiv) return;
    
    try {
        const response = await fetch("/pets");
        const serverPets = await response.json();
        
        // Show first 3 pets as featured
        const featuredPets = [...allPets, ...serverPets.slice(0, 3).map(pet => ({
            img: pet.animalType.toLowerCase() === 'dog' ? 'pages/pet1.jpg' : 'pages/pet2.jpg',
            name: pet.breed + ' #' + pet.id,
            breed: pet.breed,
            age: pet.age
        }))].slice(0, 3);
        
        featuredPetsDiv.innerHTML = '';
        featuredPets.forEach(pet => {
            const petCard = document.createElement('div');
            petCard.style.cssText = `
                background: white;
                padding: 20px;
                border-radius: 15px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                text-align: center;
                max-width: 200px;
                transition: transform 0.3s ease;
            `;
            petCard.innerHTML = `
                <img src="${pet.img}" alt="${pet.name}" style="width: 120px; height: 120px; object-fit: cover; border-radius: 10px; margin-bottom: 10px;">
                <h4 style="color: #4facfe; margin: 10px 0;">${pet.name}</h4>
                <p style="margin: 5px 0; color: #666;">${pet.breed}</p>
                <p style="margin: 5px 0; color: #666;">Age: ${pet.age} years</p>
            `;
            petCard.addEventListener('mouseenter', () => {
                petCard.style.transform = 'translateY(-5px)';
            });
            petCard.addEventListener('mouseleave', () => {
                petCard.style.transform = 'translateY(0)';
            });
            featuredPetsDiv.appendChild(petCard);
        });
    } catch (error) {
        console.error("Error loading featured pets:", error);
        featuredPetsDiv.innerHTML = '<p style="color: #666;">Featured pets will be available soon!</p>';
    }
}

setInterval(updateDateTime, 1000); // Update every second
updateDateTime(); // Initial call to show time immediately

document.addEventListener("DOMContentLoaded", function () {
    // Load featured pets on home page
    loadFeaturedPets();
    
    // Add field validation to all forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        addFieldValidation(form);
        
        // Add real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.id === 'username' || this.name === 'username') {
                    validateField(this, validationRules.username);
                } else if (this.type === 'password') {
                    validateField(this, validationRules.password);
                } else if (this.type === 'email') {
                    validateField(this, validationRules.email);
                } else if (this.required) {
                    validateField(this, validationRules.required);
                }
            });
        });
    });

    const form = document.getElementById("findForm");
    if (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            const animalType = form.querySelector("select:nth-of-type(1)").value.trim().toLowerCase();
            const breedInput = document.getElementById("Race").value.trim().toLowerCase();
            const preferredAge = form.querySelector("select:nth-of-type(2)").value.trim();
            const gender = form.querySelector("select:nth-of-type(3)").value.trim();
            const errorMessageEl = document.getElementById("error-message");

            errorMessageEl.textContent = "";

            if (!animalType || !breedInput || !preferredAge || !gender) {
                showError(errorMessageEl, "Please fill in all required fields before submitting.");
                return;
            }

            const resultsDiv = document.getElementById("match-results");
            resultsDiv.innerHTML = "";

            // Load pets from server
            try {
                const response = await fetch("/pets");
                const serverPets = await response.json();
                
                // Combine server pets with local pets
                const allAvailablePets = [...allPets, ...serverPets.map(pet => ({
                    img: pet.animalType.toLowerCase() === 'dog' ? 'pages/pet1.jpg' : 'pages/pet2.jpg',
                    name: pet.breed + ' #' + pet.id,
                    breed: pet.breed,
                    age: pet.age,
                    getsAlongWith: pet.getsAlongWith || 'Unknown',
                    ownerName: pet.ownerName,
                    ownerEmail: pet.ownerEmail,
                    comments: pet.comments
                }))];

                const matches = allAvailablePets.filter(pet => {
                    const matchBreed = breedInput === "doesn't matter" || pet.breed.toLowerCase().includes(breedInput);
                    const matchAge =
                        preferredAge === "Doesn't Matter" ||
                        (preferredAge === "0-1 year" && pet.age <= 1) ||
                        (preferredAge === "1-3 years" && pet.age > 1 && pet.age <= 3) ||
                        (preferredAge === "3+ years" && pet.age > 3);
                    return matchBreed && matchAge;
                });

                if (matches.length === 0) {
                    resultsDiv.innerHTML = `
                        <div style="text-align: center; padding: 40px; color: #666;">
                            <h3>🐾 No matches found</h3>
                            <p>Try adjusting your search criteria or check back later for new pets!</p>
                        </div>
                    `;
                    return;
                }

                // Add loading animation
                resultsDiv.innerHTML = '<div class="loading"></div> Finding your perfect match...';
                
                // Simulate search delay for better UX
                setTimeout(() => {
                    resultsDiv.innerHTML = "";
                    
                    matches.forEach((pet, index) => {
                        const petDiv = document.createElement("div");
                        petDiv.className = "pet";
                        petDiv.style.opacity = "0";
                        petDiv.style.transform = "translateY(20px)";
                        petDiv.innerHTML = `
                            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                                <img src="${pet.img}" alt="${pet.name}" style="width: 120px; height: 120px; object-fit: cover; border-radius: 15px; margin-right: 20px;">
                                <div>
                                    <h3 style="color: #4facfe; margin-bottom: 10px;">${pet.name}</h3>
                                    <p><strong>Age:</strong> ${pet.age} years</p>
                                    <p><strong>Breed:</strong> ${pet.breed}</p>
                                    <p><strong>Gets along with:</strong> ${pet.getsAlongWith}</p>
                                </div>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button class="interested-btn" data-pet="${pet.name}">❤️ Interested</button>
                                <button class="contact-btn" data-pet="${pet.name}">📞 Contact</button>
                                <button class="favorite-btn" data-pet="${pet.name}">⭐ Favorite</button>
                            </div>
                        `;
                        resultsDiv.appendChild(petDiv);
                        
                        // Animate in with delay
                        setTimeout(() => {
                            petDiv.style.transition = "all 0.6s ease";
                            petDiv.style.opacity = "1";
                            petDiv.style.transform = "translateY(0)";
                        }, index * 200);
                    });
                    
                    // Add event listeners for new buttons
                    addPetButtonListeners();
                }, 1000);
                
            } catch (error) {
                console.error("Error loading pets:", error);
                showError(errorMessageEl, "Failed to load pets. Please try again.");
            }
        });
    }

    const giveawayForm = document.getElementById("giveawayForm");
    if (giveawayForm) {
        giveawayForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const animalType = document.getElementById("animal-type").value.trim();
            const breed = document.getElementById("breed").value.trim();
            const ageOption = document.getElementById("age").value.trim();
            const gender = document.getElementById("gender").value.trim();
            const ownerName = document.getElementById("owner-name").value.trim();
            const ownerEmail = document.getElementById("owner-email").value.trim();
            const getsAlongWith = Array.from(document.querySelectorAll("input[name='getsAlongWith']:checked")).map(el => el.value).join(", ");
            const comments = document.querySelector("textarea").value.trim();
            const errorMessageEl = document.getElementById("error-message");

            const age = ageOption === "0-1 year" ? "0.5" : ageOption === "1-3 years" ? "2" : "10.5";
            const username = sessionStorage.getItem("username") || "anonymous";

            if (!animalType || !breed || !gender || !ownerName || !ownerEmail || !age) {
                errorMessageEl.textContent = "Please fill in all required fields.";
                return;
            }

            const res = await fetch("/submit-pet", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username, animalType, breed, age, gender,
                    ownerName, ownerEmail, getsAlongWith, comments
                })
            });

            const result = await res.text();
            if (result.includes("successfully")) {
                giveawayForm.reset();
                errorMessageEl.style.color = "green";
                errorMessageEl.textContent = result;
            } else {
                errorMessageEl.style.color = "red";
                errorMessageEl.textContent = result;
            }
        });
    }
    
    document.getElementById("giveaway").style.display = "none"; // Hide initially

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            console.log("Login form submitted");

            const username = document.getElementById("login-username").value.trim();
            const password = document.getElementById("login-password").value.trim();
            const errorMsg = document.getElementById("login-error");
            const successMsg = document.getElementById("login-success");
            
            // Clear previous messages
            errorMsg.textContent = "";
            successMsg.textContent = "";
            
            // Show loading
            showLoading(successMsg);

            // Enhanced validation
            const userValid = validateField(document.getElementById("login-username"), validationRules.username);
            const passValid = validateField(document.getElementById("login-password"), validationRules.password);

            if (!userValid || !passValid) {
                showError(errorMsg, "Please fix the validation errors above.");
                return;
            }

            try {
                const res = await fetch("/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password })
                });

                const result = await res.text();
                if (result.includes("successful")) {
                    sessionStorage.setItem("username", username);
                    showSuccess(successMsg, result);
                    
                    // Smooth transition to giveaway form
                    setTimeout(() => {
                        document.getElementById("giveaway").style.display = "block";
                        document.getElementById("login").style.display = "none";
                    }, 1000);
                } else {
                    showError(errorMsg, result);
                }
            } catch (error) {
                showError(errorMsg, "Network error. Please try again.");
            }
        });
    }
});

// Logout button logic
const logoutBtn = document.querySelector("button#logout-button");
if (logoutBtn) {
    logoutBtn.addEventListener("click", async function () {
        console.log("Logout button clicked");
        const response = await fetch("/logout", { method: "POST" });
        const result = await response.json();
        const msgEl = document.getElementById("logout-message");
        if (msgEl) {
            msgEl.textContent = result.message;
        }
    });
}

// Enhanced account registration
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();
      
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const errorMsg = document.getElementById("account-error");
        const successMsg = document.getElementById("account-success");
        
        // Clear previous messages
        errorMsg.textContent = "";
        successMsg.textContent = "";
        
        // Show loading
        showLoading(successMsg);
      
        // Enhanced validation
        const userValid = validateField(document.getElementById("username"), validationRules.username);
        const passValid = validateField(document.getElementById("password"), validationRules.password);
      
        if (!userValid || !passValid) {
            showError(errorMsg, "Please fix the validation errors above.");
            return;
        }
      
        try {
            // Submit to server
            const res = await fetch("/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });
          
            const result = await res.text();
            if (result.includes("successfully")) {
                showSuccess(successMsg, result);
                // Clear form after successful registration
                setTimeout(() => {
                    registerForm.reset();
                }, 2000);
            } else {
                showError(errorMsg, result);
            }
        } catch (error) {
            showError(errorMsg, "Network error. Please try again.");
        }
    });
}
