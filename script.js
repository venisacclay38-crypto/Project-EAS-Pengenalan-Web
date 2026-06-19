/* =====================================================
   FITUR INTERAKTIF PENDUKUNG
   JavaScript dibuat sederhana agar mudah dijelaskan.
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const searchInput = document.getElementById("searchInput");
const searchableSections = document.querySelectorAll(".searchable");
const saveButton = document.querySelector(".save-button");

const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let slideIndex = 0;
let autoSlide;

/* Membuka dan menutup sidebar pada tampilan mobile */
menuToggle.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});

/* Menampilkan slide carousel */
function showSlide(index) {
  slides.forEach(function (slide) {
    slide.classList.remove("active");
  });

  dots.forEach(function (dot) {
    dot.classList.remove("active");
  });

  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

/* Pindah ke slide berikutnya */
function nextCarouselSlide() {
  slideIndex++;

  if (slideIndex >= slides.length) {
    slideIndex = 0;
  }

  showSlide(slideIndex);
}

/* Pindah ke slide sebelumnya */
function prevCarouselSlide() {
  slideIndex--;

  if (slideIndex < 0) {
    slideIndex = slides.length - 1;
  }

  showSlide(slideIndex);
}

/* Carousel bergerak otomatis setiap 3 detik */
function startAutoSlide() {
  autoSlide = setInterval(function () {
    nextCarouselSlide();
  }, 3000);
}

/* Mengulang waktu otomatis setelah tombol atau dot diklik */
function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

nextSlide.addEventListener("click", function () {
  nextCarouselSlide();
  resetAutoSlide();
});

prevSlide.addEventListener("click", function () {
  prevCarouselSlide();
  resetAutoSlide();
});

dots.forEach(function (dot) {
  dot.addEventListener("click", function () {
    slideIndex = Number(dot.dataset.slide);
    showSlide(slideIndex);
    resetAutoSlide();
  });
});

/* Menjalankan carousel otomatis saat halaman dibuka */
startAutoSlide();

/* Fitur pencarian berita sederhana */
searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.toLowerCase();

  searchableSections.forEach(function (section) {
    const text = section.textContent.toLowerCase();

    if (text.includes(keyword)) {
      section.classList.remove("hidden-by-search");
    } else {
      section.classList.add("hidden-by-search");
    }
  });
});

/* Tombol simpan berita */
saveButton.addEventListener("click", function () {
  saveButton.classList.toggle("saved");

  if (saveButton.classList.contains("saved")) {
    saveButton.textContent = "Berita Disimpan";
  } else {
    saveButton.textContent = "Simpan Berita";
  }
});