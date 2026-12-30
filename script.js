// Mobile menu
var nav = document.getElementById("nav");
var menuButton = document.getElementById("menu-button");

function setMenu(open){
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", function(){ setMenu(!nav.classList.contains("open")); });
nav.addEventListener("click", function(e){ if (e.target.tagName === "A") setMenu(false); });

// Highlight the section on screen in the menu (home page only)
var links = document.querySelectorAll('#nav a[href^="#"]');

function markSection(){
    var active = links[0];
    links.forEach(function(link){
        if (document.querySelector(link.getAttribute("href")).getBoundingClientRect().top <= window.innerHeight / 3) active = link;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = links[links.length - 1];
    links.forEach(function(link){ link.classList.toggle("active", link === active); });
}

if (links.length){
    window.addEventListener("scroll", markSection, {passive: true});
    markSection();
}

document.getElementById("year").textContent = new Date().getFullYear();

// Contact form
var contactForm = document.getElementById("contact-form");
if (contactForm) contactForm.addEventListener("submit", async function(e){
    e.preventDefault();
    var form = this;
    var result = document.getElementById("form-result");
    var button = form.querySelector("button[type=submit]");

    var token = window.hcaptcha ? hcaptcha.getResponse() : "";
    if (!token){
        result.textContent = "\u2757 Please complete the CAPTCHA.";
        return;
    }

    var data = new FormData(form);
    data.set("h-captcha-response", token);
    button.disabled = true;
    result.textContent = "Sending...";

    try {
        var response = await fetch("https://formsubmit.co/ajax/julian0877@hotmail.com", {method: "POST", body: data});
        if (!response.ok) throw new Error(response.status);
        result.textContent = "\u2705 Your message has been sent!";
        form.reset();
        form.style.display = "none";
    } catch (error) {
        result.textContent = "\u274C Error sending message. Try again later.";
        hcaptcha.reset();
    } finally {
        button.disabled = false;
    }
});

// Projects carousel
(function(){
    var carousel = document.querySelector(".carousel");
    if (!carousel) return;
    var slides = carousel.querySelectorAll(".slide");
    var count = document.querySelector(".carousel-count");
    var total = slides.length;
    var current = 0;

    function render(){
        slides.forEach(function(slide, i){
            var pos = (i - current + total) % total;
            if (pos > total / 2) pos -= total;
            if (Math.abs(pos) <= 2) slide.setAttribute("data-pos", pos);
            else slide.removeAttribute("data-pos");
            slide.tabIndex = pos === 0 ? 0 : -1;
        });
        count.textContent = (current + 1) + " / " + total;
    }

    function move(step){
        current = (current + step + total) % total;
        render();
    }

    carousel.querySelector(".prev").addEventListener("click", function(){ move(-1); });
    carousel.querySelector(".next").addEventListener("click", function(){ move(1); });

    // A side slide comes to the front first; the front one opens the site
    slides.forEach(function(slide, i){
        slide.addEventListener("click", function(e){
            if (i !== current){ e.preventDefault(); current = i; render(); }
        });
    });

    carousel.addEventListener("keydown", function(e){
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
    });

    var startX = null;
    carousel.addEventListener("touchstart", function(e){ startX = e.touches[0].clientX; }, {passive: true});
    carousel.addEventListener("touchend", function(e){
        if (startX === null) return;
        var diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 40) move(diff > 0 ? -1 : 1);
        startX = null;
    });

    render();
})();
