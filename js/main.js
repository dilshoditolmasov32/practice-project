const hamburger = document.querySelector("#hamburger-menu");

const mobileMenu = document.querySelector(".mobile-menu");


hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active")
});


window.addEventListener("scroll", function () {
  toggleBacktop();
});

let backtop = document.getElementById("backtop-btn");

function toggleBacktop() {
  if (
    document.body.scrollTop > 400 ||
    document.documentElement.scrollTop > 400
  ) {
    backtop.classList.add('backtop-show')
  } else {
    backtop.classList.remove('backtop-show')
  }
}


function backtopFunc() {
     document.body.scrollTop = 0; 
     document.documentElement.scrollTop = 0; 
}