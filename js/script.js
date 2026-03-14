
function updateISTTime() {
    const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    };

    const formatter = new Intl.DateTimeFormat("en-IN", options);
    const time = formatter.format(new Date());

    document.getElementById("ist-time").textContent = time;
}

updateISTTime();
setInterval(updateISTTime, 1000);

const pupils = document.querySelectorAll(".pupil");

document.addEventListener("mousemove", (e) => {
  pupils.forEach(pupil => {
    const eye = pupil.parentElement;
    const rect = eye.getBoundingClientRect();

    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;

    const deltaX = e.clientX - eyeX;
    const deltaY = e.clientY - eyeY;

    const angle = Math.atan2(deltaY, deltaX);

    const maxRadius = 6; // controls how far pupil moves

    const moveX = Math.cos(angle) * maxRadius;
    const moveY = Math.sin(angle) * maxRadius;

    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

const logos = document.querySelectorAll(".logo-track img");
const tooltip = document.querySelector(".logo-tooltip");

logos.forEach(logo => {

  logo.addEventListener("mouseenter", () => {
    tooltip.innerText = logo.dataset.name;
    tooltip.style.opacity = "1";
  });

  logo.addEventListener("mousemove", (e) => {
    const sliderRect = document.querySelector(".logo-slider").getBoundingClientRect();

    tooltip.style.left = (e.clientX - sliderRect.left) + "px";
    tooltip.style.top = (e.clientY - sliderRect.top) + "px";
  });

  logo.addEventListener("mouseleave", () => {
    tooltip.style.opacity = "0";
  });

});

const zoomSection = document.querySelector(".zoom-section");
const zoomImage = document.querySelector(".zoom-wrapper img");

window.addEventListener("scroll", () => {

  const rect = zoomSection.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight && rect.bottom > 0) {

    const scrollProgress = 1 - (rect.top / windowHeight);

    const scaleValue = 1.3 - (scrollProgress * 0.3);

    zoomImage.style.transform = `scale(${scaleValue})`;
  }

});

const motivationSection = document.querySelector(".motivation");

window.addEventListener("scroll", () => {
  const rect = motivationSection.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight - 100) {
    motivationSection.classList.add("show");
  }
});

const counters = document.querySelectorAll(".counter");

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const increment = target / 100;

    const updateCounter = () => {
      const current = +counter.innerText;

      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
};

const statsSection = document.querySelector(".stats-section");

window.addEventListener("scroll", () => {
  const rect = statsSection.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight - 100) {
    animateCounters();
  }
});

const testimonialCards = document.querySelectorAll(".testimonial-card");

const revealTestimonials = () => {
  testimonialCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100) {
      card.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealTestimonials);  

const bigName = document.querySelector(".big-name");

window.addEventListener("scroll", () => {
  const rect = bigName.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight - 100) {
    bigName.classList.add("show");
  }
});


const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.2,
    ease: "power2.out"
  });
});

const hoverElements = document.querySelectorAll("a, button");

hoverElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.width = "70px";
    cursor.style.height = "70px";
    cursor.style.borderColor = "#fff";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.width = "40px";
    cursor.style.height = "40px";
  });
});