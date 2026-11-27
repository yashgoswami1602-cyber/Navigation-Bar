console.log("hello world")


// Mobile Navigation

const menuBtn=document.getElementById("menuBtn");
const navLinks=document.getElementById("navLinks");

console.log(menuBtn);
console.log(navLinks);

menuBtn.addEventListener("click",function(){
    navLinks.classList.toggle("active");

    const isOpen=navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded",isOpen);
});


// close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link=>{
    link.addEventListener("click",function(){
    navLinks.classList.remove("active");
    menuBtn.setAttribute("aria-expanded","false");
    
    });
});
    
    
//     "click",