// 1. Scroll Progress & Back to Top
window.addEventListener("scroll", () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector(".scroll-progress").style.width = scrolled + "%";

    const btn = document.getElementById("backToTop");
    btn.style.display = winScroll > 500 ? "block" : "none";

    // PARALLAX EFFECT FOR BACKGROUND ICONS
    const icons = document.querySelectorAll('.icon');
    icons.forEach((icon, index) => {
        const speed = (index + 1) * 0.15;
        icon.style.transform = `translateY(${winScroll * speed * -1}px)`;
    });
});

document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 2. Intersection Observer (Reveals)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section-reveal, .image-reveal').forEach(el => observer.observe(el));

// 3. Lightbox Logic
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("fullImage");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".img-card img").forEach(img => {
    img.onclick = function() {
        modal.style.display = "block";
        modalImg.src = this.src;
        document.getElementById("caption").innerHTML = "Full Portfolio View";
    }
});

closeModal.onclick = () => modal.style.display = "none";
modal.onclick = (e) => { if(e.target !== modalImg) modal.style.display = "none"; };









const toggle = document.getElementById('modeToggle');

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    document.body.classList.add('aesthetics-mode');
  } else {
    document.body.classList.remove('aesthetics-mode');
  }
});