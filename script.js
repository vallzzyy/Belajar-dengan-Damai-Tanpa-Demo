const motivasi = [
  "Belajar dengan damai membuka jalan menuju masa depan cerah.",
  "Dialog yang baik lebih kuat dari teriakan di jalanan.",
  "Ketika hati tenang, ilmu lebih mudah masuk.",
  "Solusi damai selalu memberi hasil yang lebih baik.",
  "Belajar tanpa demo, sukses tanpa ego."
];

function tampilkanMotivasi() {
  const randomIndex = Math.floor(Math.random() * motivasi.length);
  const pesanEl = document.getElementById("pesan");
  pesanEl.textContent = motivasi[randomIndex];
  pesanEl.classList.remove("show");
  void pesanEl.offsetWidth; // reset animasi
  pesanEl.classList.add("show");
}