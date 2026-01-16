// Scroll to section
function scrollToSection(id) {
  const section = document.getElementById(id);
  if(section){
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// Navbar shadow on scroll
document.addEventListener("scroll", function() {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.classList.add("shadow-lg");
  } else {
    nav.classList.remove("shadow-lg");
  }
});

// COUNTER ANIMATION
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / 200;
    if(count < target){
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        updateCount();
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(counter);
});

