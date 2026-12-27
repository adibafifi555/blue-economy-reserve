// Blue Economy Reserve – small interactive features

// 1. Show the current year in the footer
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// 2. Volunteer form: check that at least one activity is chosen,
//    then show a thank-you message instead of leaving the page.
var form = document.getElementById("volunteer-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var msg = document.getElementById("form-msg");
    var activities = form.querySelectorAll('input[name="activity"]:checked');
    if (activities.length === 0) {
      msg.style.color = "#c62828";
      msg.textContent = "Please choose at least one activity.";
      return;
    }
    var name = form.elements["name"].value;
    msg.style.color = "#2e7d32";
    msg.textContent = "Thank you, " + name + "! We will contact you by e-mail soon.";
    form.reset();
  });
}

// 3. Gallery lightbox: click a photo to see it in full size
var lightbox = document.getElementById("lightbox");
if (lightbox) {
  var lbImg = lightbox.querySelector("img");
  var lbText = lightbox.querySelector("p");
  document.querySelectorAll(".gallery figure").forEach(function (fig) {
    fig.addEventListener("click", function () {
      var img = fig.querySelector("img");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbText.textContent = fig.querySelector("figcaption").textContent;
      lightbox.hidden = false;
    });
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target !== lbImg) lightbox.hidden = true;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") lightbox.hidden = true;
  });
}

// 4. Back-to-top button appears after scrolling down
var toTop = document.getElementById("to-top");
if (toTop) {
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 400);
  });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
