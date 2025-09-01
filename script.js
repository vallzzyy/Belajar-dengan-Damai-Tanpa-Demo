// Typing Effect
const text = "Belajar dengan Damai, Tanpa Demo";
let idx = 0;
function ketikJudul() {
  if (idx < text.length) {
    document.getElementById("typing").textContent += text.charAt(idx);
    idx++;
    setTimeout(ketikJudul, 90);
  }
}
window.onload = ketikJudul;

// Motivasi Generator
const motivasi = [
  "🌱 Belajar damai membuka pintu masa depan gemilang.",
  "🤝 Dialog lebih kuat daripada teriakan di jalanan.",
  "🧘 Pikiran tenang, ilmu mudah masuk.",
  "✨ Solusi damai selalu membawa kebaikan.",
  "🚀 Belajar tanpa demo, sukses tanpa ego."
];
function tampilkanMotivasi() {
  const randomIndex = Math.floor(Math.random() * motivasi.length);
  const pesanEl = document.getElementById("pesan");
  pesanEl.textContent = motivasi[randomIndex];
  pesanEl.classList.remove("show");
  void pesanEl.offsetWidth;
  pesanEl.classList.add("show");
}

// Quote Slider
const quotesList = [
  "📘 Pendidikan adalah senjata paling ampuh untuk mengubah dunia. – Nelson Mandela",
  "🤝 Damai bukanlah ketiadaan konflik, melainkan kemampuan mengelolanya dengan dialog.",
  "🚫 Aspirasi tanpa demo, disampaikan dengan santun, lebih mudah diterima.",
  "🌟 Masa depan cerah dimulai dari hati yang tenang."
];
let currentSlide = 0;
function showSlide(index) {
  const quotes = document.getElementById("quotes");
  quotes.style.opacity = 0;
  setTimeout(() => {
    quotes.textContent = quotesList[index];
    quotes.style.opacity = 1;
  }, 300);
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % quotesList.length;
  showSlide(currentSlide);
}
function prevSlide() {
  currentSlide = (currentSlide - 1 + quotesList.length) % quotesList.length;
  showSlide(currentSlide);
}
setInterval(nextSlide, 5000);
showSlide(currentSlide);

// Dark/Light Mode Toggle pakai emoji
function toggleMode() {
  document.body.classList.toggle("dark");
  const btn = document.querySelector(".toggle-mode");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

// Atur default tombol sesuai mode awal
window.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".toggle-mode");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


// Scroll Animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".scroll").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });

  // Scroll to Top visibility
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// Scroll To Top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
