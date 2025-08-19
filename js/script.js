let menuIcon=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menuIcon.onclick =()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () =>{
    let currentSection = '';
    
    sections.forEach(sec =>{
        let top=window.scrollY;
        let offset=sec.offsetTop - 150;
        let height=sec.offsetHeight;
        let id=sec.getAttribute('id');

        if(top >= offset && top<offset+height){
            currentSection = id;
            navLinks.forEach(links =>{
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' +id+ ']').classList.add('active');
            });
        };
    });

    // Auto-reset Read More when leaving About section
    if (currentSection !== 'about') {
        resetReadMore();
    }

    let header=document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY>100);


    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

};


ScrollReveal({
     reset: true,
    distance:"80px",
    duration:2000,
    delay:200
 });

ScrollReveal().reveal('.home-content, .heading', { origin:'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin:'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin:'left'});
ScrollReveal().reveal('.home-content p, .about-content', { origin:'right'});


// import Typed from 'typed.js';

const typed=new Typed('.multiple-text',{
    strings:['Software Developer','Problem Solver','Quick Learner','Cloud Enthusiast'],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});

// Read More functionality
function toggleReadMore(event) {
    // Prevent default link behavior
    if (event) {
        event.preventDefault();
    }
    
    const shortText = document.getElementById('short-text');
    const fullText = document.getElementById('full-text');
    const readMoreBtn = document.getElementById('read-more-btn');
    
    if (fullText.style.display === 'none') {
        shortText.style.display = 'none';
        fullText.style.display = 'inline';
        readMoreBtn.textContent = 'Read Less';
    } else {
        shortText.style.display = 'inline';
        fullText.style.display = 'none';
        readMoreBtn.textContent = 'Read More';
    }
}


// Ensure About section collapses when leaving it
function resetReadMore() {
    const shortText = document.getElementById('short-text');
    const fullText = document.getElementById('full-text');
    const readMoreBtn = document.getElementById('read-more-btn');
    if (shortText && fullText && readMoreBtn) {
        shortText.style.display = 'inline';
        fullText.style.display = 'none';
        readMoreBtn.textContent = 'Read More';
    }
}




//Contact Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (form) {
        form.addEventListener("submit", async function(e) {
            e.preventDefault();

            // Show loading message
            formStatus.innerHTML = '<p style="color: #0ef;">Sending message...</p>';
            formStatus.style.display = "block";
            
            // Get form data 
            let formData = new FormData(form);

            // For demo purposes, simulate form submission 
            try {
                let response = await fetch(form.action, {
                    method: form.method,
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    formStatus.innerHTML = '<p style="color: #0ef;">✅ Message sent successfully! I\'ll get back to you soon.</p>';
                    form.reset();
                } else {
                    formStatus.innerHTML = '<p style="color: red;">❌ Oops! Something went wrong.</p>';
                }
            } catch (error) {
                formStatus.innerHTML = '<p style="color: red;">❌ Failed to send. Try again later.</p>';
            }

            // Hide message after 10 seconds
            setTimeout(() => {
                formStatus.style.display = "none";
            }, 10000);
        });
    }
});
