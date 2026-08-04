
let images = [
   "image12.jpeg",
  "image13.jpeg",
  "image15.jpeg"
];

let index = 0;

setInterval(() => {
  index++;

  if (index >= images.length) {
    index = 0;
  }

document.querySelector(".hero").style.backgroundImage =
`linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('${images[index]}')`;

}, 5000);



document.querySelectorAll(".navbar-nav .nav-link, .dropdown-item").forEach(item => {
    item.addEventListener("click", function () {
        const navbar = document.getElementById("navbarTogglerDemo02");
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar);
        bsCollapse.hide();
    });
});



















