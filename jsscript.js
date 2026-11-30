document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let currentSlide = 0;

  function showSlide(index) {
    if (slides.length === 0) return;

    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentSlide - 1);
    });

    nextBtn.addEventListener("click", () => {
      showSlide(currentSlide + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const slideIndex = parseInt(dot.getAttribute("data-index"), 10);
        showSlide(slideIndex);
      });
    });

    setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000);
  }

  const toggleButtons = document.querySelectorAll(".toggle-password");

  toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-target");
      const passwordInput = document.getElementById(targetId);

      if (passwordInput) {
        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          button.textContent = "Fshih";
        } else {
          passwordInput.type = "password";
          button.textContent = "Shfaq";
        }
      }
    });
  });

  const featureTitle = document.getElementById("featureTitle");
  if (featureTitle) {
    const params = new URLSearchParams(window.location.search);
    const funksioni = params.get("funksioni");
    if (funksioni) {
      featureTitle.textContent = `"${funksioni}" po vjen së shpejti!`;
    }
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const msg = document.getElementById("loginMessage");

      if (!email || !password) {
        msg.textContent = "Ju lutem plotësoni email-in dhe fjalëkalimin.";
        msg.className = "form-message error";
        return;
      }

      msg.textContent = "Hyrja u krye me sukses! Po ridrejtoheni...";
      msg.className = "form-message success";
      setTimeout(() => {
        window.location.href = "coming-soon.html?funksioni=Paneli%20i%20P%C3%ABrdoruesit";
      }, 1200);
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const plan = document.getElementById("membershipPlan").value;
      const password = document.getElementById("regPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const termsChecked = document.getElementById("termsCheck").checked;
      const msg = document.getElementById("registerMessage");

      if (!firstName || !lastName || !email || !plan) {
        msg.textContent = "Ju lutem plotësoni të gjitha fushat e detyrueshme.";
        msg.className = "form-message error";
        return;
      }

      if (password.length < 6) {
        msg.textContent = "Fjalëkalimi duhet të ketë të paktën 6 karaktere.";
        msg.className = "form-message error";
        return;
      }

      if (password !== confirmPassword) {
        msg.textContent = "Fjalëkalimet nuk përputhen.";
        msg.className = "form-message error";
        return;
      }

      if (!termsChecked) {
        msg.textContent = "Duhet të pranoni kushtet e përdorimit për t'u regjistruar.";
        msg.className = "form-message error";
        return;
      }

      msg.textContent = `Urime ${firstName}! Regjistrimi në LifeFitness u krye me sukses.`;
      msg.className = "form-message success";
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    });
  }
});