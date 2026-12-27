// header becomes solid after scrolling
addEventListener("scroll",function(){document.querySelector("header").classList.toggle("solid",scrollY>60);});
// reveal elements as they enter the screen
var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.15});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
