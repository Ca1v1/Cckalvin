const text = "Ni Hao, Wo Jiao Calvin";
const typingElement = document.getElementById("typing");
let i = 0;

function typeEffect() {
  if (i < text.length) {
    typingElement.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 230);
  } else {
 
    setTimeout(() => {
   
      document.querySelector("#intro h1").classList.add("scale-out");
      document.querySelector(".subtitle").classList.add("scale-out");
      document.querySelector(".footer").classList.add("scale-out");
    }, 2000);
  }
}


typeEffect();


setTimeout(() => {

  document.getElementById("intro").style.display = "none";
  

  const main = document.getElementById("main");
  main.classList.remove("hidden");
  main.classList.add("show");
  

  document.body.style.overflow = "auto";
}, 11500);


document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      } else {
        entry.target.classList.remove('fade-in');
      }
    });
  }, observerOptions);


  const allSections = document.querySelectorAll('section');
  allSections.forEach(section => {
    observer.observe(section);
  });
});

