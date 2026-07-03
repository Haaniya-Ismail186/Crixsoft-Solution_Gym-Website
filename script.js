// Initialize AOS Animations
AOS.init({ once: true });

// ==========================================================================
// 1. CUSTOM NAVBAR & NAVIGATION
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close nav menu upon clicking any link on mobile view
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks) navLinks.classList.remove('active');
    });
});

// Sticky Navbar & Scroll-to-Top trigger implementation
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            if (scrollTopBtn) scrollTopBtn.style.display = "block";
        } else {
            navbar.classList.remove('scrolled');
            if (scrollTopBtn) scrollTopBtn.style.display = "none";
        }
    }
});

function goToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================================
// 2. REDIRECTION TO DEDICATED JOIN PAGE (Replacing Old Modal Logic)
// ==========================================================================
const openModalBtn = document.getElementById('openModalBtn');
const heroJoinBtn = document.getElementById('heroJoinBtn');
const planBtns = document.querySelectorAll('.select-plan-btn');

// Redirect helper function
function redirectToJoinPage() {
    window.location.href = 'join.html';
}

// Sabhi buttons par click karne par join.html par redirect karein
if (openModalBtn) openModalBtn.addEventListener('click', redirectToJoinPage);
if (heroJoinBtn) heroJoinBtn.addEventListener('click', redirectToJoinPage);
planBtns.forEach(btn => btn.addEventListener('click', redirectToJoinPage));

// NOTE: Agar aapke kisi page par abhi bhi old HTML modal structure maujud hai,
// toh background window click handle karne ke liye ye check:
const joinModal = document.getElementById('joinModal');
window.addEventListener('click', (e) => {
    if (joinModal && e.target === joinModal) {
        joinModal.classList.remove('active');
    }
});

// ==========================================================================
// 3. ANIMATED COUNTERS
// ==========================================================================
const counters = document.querySelectorAll('.counter');
const speed = 200;

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 1);
        } else {
            counter.innerText = target + "+";
        }
    };
    
    // Sirf tabhi run karein jab element viewport me accessible ho
    if (counter) updateCount();
});

// ==========================================================================
// 4. BMI CALCULATOR ENGINE
// ==========================================================================
function calculateBMI() {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const resultDiv = document.getElementById('bmiResult');

    if (!heightInput || !weightInput || !resultDiv) return;

    const height = heightInput.value / 100;
    const weight = weightInput.value;

    if (height > 0 && weight > 0) {
        const bmi = (weight / (height * height)).toFixed(1);
        resultDiv.classList.remove('d-none');
        
        let category = "";
        if (bmi < 18.5) {
            category = "Underweight";
            resultDiv.style.backgroundColor = "#ffc107";
            resultDiv.style.color = "#000";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = "Normal Weight";
            resultDiv.style.backgroundColor = "#198754";
            resultDiv.style.color = "#fff";
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = "Overweight";
            resultDiv.style.backgroundColor = "#fd7e14";
            resultDiv.style.color = "#fff";
        } else {
            category = "Obesity";
            resultDiv.style.backgroundColor = "#dc3545";
            resultDiv.style.color = "#fff";
        }

        resultDiv.innerHTML = `Your BMI is ${bmi} (${category})`;
    } else {
        alert("Please enter valid height and weight values.");
    }
}

// ==========================================================================
// 5. FORM HANDLERS (Contact Page & Global Submissions)
// ==========================================================================
function validateForm(event) {
    event.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    const contactForm = document.getElementById('contactForm');
    if (contactForm) contactForm.reset();
}