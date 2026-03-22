// Start FIXED NAV BAR WHEN SCROLLING
window.addEventListener("scroll", function () {
  var header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 0);
}
)
// END FIXED NAV BAR WHEN SCROLLING



// Start Media  Menu
const menuIcon = document.getElementById("menu-icon");
const menuList = document.getElementById("menu-list");

menuIcon.addEventListener("click", function() {

  if (menuList.style.display === "none" || menuList.style.display === "") {
      menuList.style.display = "block";
  } else {
      menuList.style.display = "none";
  }
});
// End Media  Menu






// Start Dark Mode 
var icon=document.getElementById("icon");
icon.onclick = function() {
  document.body.classList.toggle("dark-theme");
  if(document.body.classList.contains("dark-theme")){
    // icon.src="images/dark theme icon/sun.png";
    icon.src="photos/sun1.webp";
  }
  
  else {
    icon.src="photos/moon1.png";
  }
}
// End Dark Mode






 // Start Love
 document.addEventListener("DOMContentLoaded", function() {
  const likeButtons = document.querySelectorAll(".like-button"); // Select all like buttons

  likeButtons.forEach(function(likeButton) {
    const heartIcon = likeButton.querySelector(".heart-icon");
    const likesAmountLabel = likeButton.querySelector(".likes-amount");

    let likesAmount = parseInt(likesAmountLabel.textContent);

    heartIcon.addEventListener("click", () => {
      heartIcon.classList.toggle("liked");
      likeButton.classList.toggle("clicked"); // Toggle class on .like-button
      if (heartIcon.classList.contains("liked")) {
        likesAmount++;
      } else {
        likesAmount--;
      }

      likesAmountLabel.innerHTML = likesAmount;
    });
  });
});
// End Love






// Start Animation On Scroll
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Toggle the 'active' class based on whether the entry is intersecting
      entry.target.classList.toggle('active', entry.isIntersecting);
    });
  }, {
    // Optional: Adjust the root margin or threshold as needed to change when the reveal happens
    threshold: 0.1 // This means the callback will trigger when 10% of the target is visible
  });

  document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
  });
});
  // End Animation On Scroll











  // IMAGE SLIDER 
 function openModal1() {
  document.getElementById("myModal1").style.display = "block";
}

// Function to close modal for 1st place
function closeModal1() {
  document.getElementById("myModal1").style.display = "none";
}

// Function to control slides in modal for 1st place
var slideIndex1 = 1;
showSlides1(slideIndex1);

function plusSlides1(n) {
  showSlides1(slideIndex1 += n);
}

function currentSlide1(n) {
  showSlides1(slideIndex1 = n);
}

function showSlides1(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides1");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");

  if (n > slides.length) {
      slideIndex1 = 1;
  }
  if (n < 1) {
      slideIndex1 = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex1 - 1].style.display = "block";
  dots[slideIndex1 - 1].className += " active";
  captionText.innerHTML = dots[slideIndex1 - 1].alt;
}

// Function to open modal for 2nd place
function openModal2() {
  document.getElementById("myModal2").style.display = "block";
}

// Function to close modal for 2nd place
function closeModal2() {
  document.getElementById("myModal2").style.display = "none";
}

// Function to control slides in modal for 2nd place
var slideIndex2 = 1;
showSlides2(slideIndex2);

function plusSlides2(n) {
  showSlides2(slideIndex2 += n);
}

function currentSlide2(n) {
  showSlides2(slideIndex2 = n);
}

function showSlides2(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides2");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");

  if (n > slides.length) {
      slideIndex2 = 1;
  }
  if (n < 1) {
      slideIndex2 = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex2 - 1].style.display = "block";
  dots[slideIndex2 - 1].className += " active";
  captionText.innerHTML = dots[slideIndex2 - 1].alt;
}

// Function to open modal for 3rd place
function openModal3() {
  document.getElementById("myModal3").style.display = "block";
}

// Function to close modal for 3rd place
function closeModal3() {
  document.getElementById("myModal3").style.display = "none";
}

// Function to control slides in modal for 3rd place
var slideIndex3 = 1;
showSlides3(slideIndex3);

function plusSlides3(n) {
  showSlides3(slideIndex3 += n);
}

function currentSlide3(n) {
  showSlides3(slideIndex3 = n);
}

function showSlides3(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides3");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");

  if (n > slides.length) {
      slideIndex3 = 1;
  }
  if (n < 1) {
      slideIndex3 = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex3 - 1].style.display = "block";
  dots[slideIndex3 - 1].className += " active";
  captionText.innerHTML = dots[slideIndex3 - 1].alt;
}
// End Image Slider
