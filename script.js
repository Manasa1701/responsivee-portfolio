const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

const html = document.documentElement;

if (html.getAttribute("data-theme") === "light") {

html.setAttribute("data-theme", "dark");
toggleBtn.innerHTML =
'<i class="fa-solid fa-sun"></i>';

} else {

html.setAttribute("data-theme", "light");
toggleBtn.innerHTML =
'<i class="fa-solid fa-moon"></i>';

}

});