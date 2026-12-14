const urunler = [
 {
 ad: "Espresso",
 kategori: "kahve",
 kategoriAdi: "Kahve",
 fiyat: 75,
 ikon: "☕",
 aciklama: "Yoğun aromalı ve klasik İtalyan kahvesi."
 },
 {
 ad: "Karamel Latte",
 kategori: "kahve",
 kategoriAdi: "Kahve",
 fiyat: 95,
 ikon: "☕",
 aciklama: "Yumuşak içimli, karamel aromalı latte."
 },
 {
 ad: "Türk Kahvesi",
 kategori: "kahve",
 kategoriAdi: "Kahve",
 fiyat: 70,
 ikon: "☕",
 aciklama: "Geleneksel yöntemle hazırlanan Türk kahvesi."
 },
 {
 ad: "Çikolatalı Cheesecake",
 kategori: "tatli",
 kategoriAdi: "Tatlı",
 fiyat: 120,
 ikon: "🍰",
 aciklama: "Yoğun çikolatalı cheesecake."
 },
 {
 ad: "Havuçlu Kek",
 kategori: "tatli",
 kategoriAdi: "Tatlı",
 fiyat: 90,
 ikon: "🍰",
 aciklama: "Tarçın aromalı ev yapımı kek."
 },
 {
 ad: "Ev Yapımı Limonata",
 kategori: "soguk",
 kategoriAdi: "Soğuk İçecek",
 fiyat: 80,
 ikon: "🍋",
 aciklama: "Taze limonlarla hazırlanan limonata."
 },
 {
 ad: "Buzlu Latte",
 kategori: "soguk",
 kategoriAdi: "Soğuk İçecek",
 fiyat: 100,
 ikon: "🧊",
 aciklama: "Soğuk süt ve espresso ile hazırlanan latte."
 }
];

function urunleriListele(liste) {
 const menuList = document.getElementById("menuList");
 const menuMessage = document.getElementById("menuMessage");

 if (!menuList) {
 return;
 }

 menuList.innerHTML = "";

 if (liste.length === 0) {
 menuMessage.textContent = "Ürün bulunamadı.";
 return;
 }

 menuMessage.textContent = liste.length + " ürün listeleniyor.";

 liste.forEach(function (urun) {
 const urunKarti = document.createElement("article");

 urunKarti.className = "menu-card";

 urunKarti.innerHTML = `
 <div class="menu-card-icon">${urun.ikon}</div>
 <h3>${urun.ad}</h3>
 <p>${urun.aciklama}</p>
 <div class="menu-card-bottom">
 <strong>${urun.fiyat} TL</strong>
 <span class="category-label">${urun.kategoriAdi}</span>
 </div>
 `;

 menuList.appendChild(urunKarti);
 });
}

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(function (button) {
 button.addEventListener("click", function () {
 filterButtons.forEach(function (buton) {
 buton.classList.remove("active");
 });

 button.classList.add("active");

 const secilenKategori = button.dataset.category;

 if (secilenKategori === "hepsi") {
 urunleriListele(urunler);
 } else {
 const filtrelenmisUrunler = urunler.filter(function (urun) {
 return urun.kategori === secilenKategori;
 });

 urunleriListele(filtrelenmisUrunler);
 }
 });
});

const searchInput = document.getElementById("searchInput");

if (searchInput) {
 searchInput.addEventListener("input", function () {
 const aramaKelimesi = searchInput.value.toLowerCase().trim();

 const aramaSonucu = urunler.filter(function (urun) {
 return (
 urun.ad.toLowerCase().includes(aramaKelimesi) ||
 urun.kategoriAdi.toLowerCase().includes(aramaKelimesi)
 );
 });

 urunleriListele(aramaSonucu);
 });
}

if (document.getElementById("menuList")) {
 urunleriListele(urunler);
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
 contactForm.addEventListener("submit", function (event) {
 event.preventDefault();

 const name = document.getElementById("name").value.trim();
 const email = document.getElementById("email").value.trim();
 const message = document.getElementById("message").value.trim();

 const nameError = document.getElementById("nameError");
 const emailError = document.getElementById("emailError");
 const messageError = document.getElementById("messageError");
 const successMessage = document.getElementById("successMessage");

 nameError.textContent = "";
 emailError.textContent = "";
 messageError.textContent = "";
 successMessage.textContent = "";

 let formValid = true;

 if (name === "") {
 nameError.textContent = "Lütfen adınızı yazın.";
 formValid = false;
 }

 const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 if (email === "") {
 emailError.textContent = "Lütfen e-posta adresinizi yazın.";
 formValid = false;
 } else if (!emailPattern.test(email)) {
 emailError.textContent = "Geçerli bir e-posta yazın.";
 formValid = false;
 }

 if (message === "") {
 messageError.textContent = "Lütfen mesajınızı yazın.";
 formValid = false;
 }

 if (formValid) {
 successMessage.textContent =
 "Mesajınız başarıyla alındı. En kısa sürede dönüş yapacağız.";

 contactForm.reset();
 }
 });
}
