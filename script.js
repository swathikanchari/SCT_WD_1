// Select Navbar
const navbar = document.getElementById("navbar");

// Scroll Event
window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }

});