// Smooth scrolling when clicking navbar links
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Fan voting feature
function vote(player){

    const result = document.getElementById("result");

    result.innerText = "You voted for " + player + " 🔥";

}


// Highlight active navbar while scrolling
window.addEventListener("scroll", () => {

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});