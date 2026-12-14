const form = document.getElementById("contact-form");
const namaInput = document.getElementById("nama");
const emailInput = document.getElementById("email");
const pesanInput = document.getElementById("pesan");

const errorNama = document.getElementById("error-nama");
const errorEmail = document.getElementById("error-email");
const errorPesan = document.getElementById("error-pesan");
const successMessage = document.getElementById("form-success");

// Fungsi validasi Nama
function validasiNama() {
  const nilaiNama = namaInput.value.trim();

  if (nilaiNama === "") {
    errorNama.textContent = "Nama lengkap wajib diisi.";
    namaInput.classList.add("input-error");
    return false;
  }

  errorNama.textContent = "";
  namaInput.classList.remove("input-error");
  return true;
}

// Fungsi validasi Email
function validasiEmail() {
  const nilaiEmail = emailInput.value.trim();

  if (nilaiEmail === "") {
    errorEmail.textContent = "Email wajib diisi.";
    emailInput.classList.add("input-error");
    return false;
  }

  if (!nilaiEmail.includes("@")) {
    errorEmail.textContent = "Email harus mengandung karakter @ (contoh: nama@email.com).";
    emailInput.classList.add("input-error");
    return false;
  }

  errorEmail.textContent = "";
  emailInput.classList.remove("input-error");
  return true;
}

// Fungsi validasi Pesan
function validasiPesan() {
  const nilaiPesan = pesanInput.value.trim();

  if (nilaiPesan === "") {
    errorPesan.textContent = "Pesan wajib diisi.";
    pesanInput.classList.add("input-error");
    return false;
  }

  if (nilaiPesan.length < 10) {
    errorPesan.textContent = "Pesan minimal harus terdiri dari 10 karakter.";
    pesanInput.classList.add("input-error");
    return false;
  }

  errorPesan.textContent = "";
  pesanInput.classList.remove("input-error");
  return true;
}

// Event tambahan (change): validasi langsung saat pengguna berpindah field
namaInput.addEventListener("change", validasiNama);
emailInput.addEventListener("change", validasiEmail);
pesanInput.addEventListener("change", validasiPesan);

// Event utama (submit): validasi seluruh form tanpa reload halaman
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const isNamaValid = validasiNama();
  const isEmailValid = validasiEmail();
  const isPesanValid = validasiPesan();

  if (isNamaValid && isEmailValid && isPesanValid) {
    // Pastikan semua pesan error bersih
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorPesan.textContent = "";
    namaInput.classList.remove("input-error");
    emailInput.classList.remove("input-error");
    pesanInput.classList.remove("input-error");

    // Tampilkan notifikasi sukses
    successMessage.textContent = "Pesan berhasil dikirim!";
    alert("Pesan berhasil dikirim!");

    // Reset isi form
    form.reset();
  } else {
    successMessage.textContent = "";
  }
});