

// Soal 1: Penentu Grade (variabel + if-else)

const nilai = 82;

if (nilai >= 85) {
  console.log("A");
} else if (nilai >= 70) {
  console.log("B");
} else if (nilai >= 55) {
  console.log("C");
} else {
  console.log("D");
}


// Soal 2: Kalkulator Sederhana (switch)

const angka1 = 10;
const angka2 = 4;
const operator = "*";

switch (operator) {
  case "+":
    console.log(angka1 + angka2);
    break;
  case "-":
    console.log(angka1 - angka2);
    break;
  case "*":
    console.log(angka1 * angka2);
    break;
  case "/":
    console.log(angka1 / angka2);
    break;
  default:
    console.log("Operator tidak valid");
    break;
}


// Soal 3: Deret Angka Genap (perulangan for)

for (let i = 1; i <= 20; i++) {
  // Mengecek apakah angka genap menggunakan modulo (%)
  if (i % 2 === 0) {
    console.log(i);
  }
}


// Soal 4: Hitung Mundur (perulangan while)

let hitung = 10;

while (hitung >= 1) {
  console.log(hitung);
  hitung--; // Mengurangi nilai hitung di setiap iterasi
}

console.log("Selesai!");
