
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show button after scrolling 250px
window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// Smooth scroll to top
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});




  

    function toggleMenu() {
      document.getElementById("menu").classList.toggle("active");
    }
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });




    const items = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    let index = 0;

    function showTestimonial(n) {
      items.forEach((item, i) => {
        item.classList.toggle('active', i === n);
        dots[i].classList.toggle('active', i === n);
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        index = i;
        showTestimonial(index);
      });
    });

    setInterval(() => {
      index = (index + 1) % items.length;
      showTestimonial(index);
    }, 4000);





  // Wait until the page fully loads
  window.addEventListener("load", function () {
    const loader = document.querySelector(".cube-loader");
    loader.style.opacity = "0";         // fade out
    setTimeout(() => {
      loader.style.display = "none";    // remove from view
    }, 800); // delay to match fade effect
  });




  

  // Wait for page load
  window.addEventListener("load", () => {
    // Set timeout for 2 seconds
    setTimeout(() => {
      const preloader = document.getElementById("preloader");
      preloader.classList.add("fade-out"); // Fade out
      // Optionally remove from DOM after fade-out
      setTimeout(() => {
        preloader.style.display = "none";
        document.getElementById("content").classList.remove("hidden");
      }, 1000); // matches CSS transition duration
    }, 2000); // 2 seconds
  });

