// # some
const numbers = [1, 3, 5, 8, 9];

const adaGenap = numbers.some((number) => number % 2 === 0);
console.log(adaGenap);

// 2
const peranUser = [
  { nama: "Budi", peran: "editor" },
  { nama: "Siti", peran: "viewer" },
  { nama: "Andi", peran: "admin" }
];
// Cek apakah ada setidaknya satu user dengan peran 'admin'
const adaAdmin = peranUser.some((user) => user.peran === 'admin');
console.log(adaAdmin);


// 3
const keranjang = [
  { produk: "Buku", stok: 10 },
  { produk: "Pensil", stok: 0 },
  { produk: "Penggaris", stok: 5 }
];

// Cek apakah ada barang yang habis di keranjang
const adaBarangHabis = keranjang.some((barang) => barang.stok === 0);
console.log(adaBarangHabis);


// # every
const angka = [2, 4, 6, 8, 10];

// Cek apakah semua angka lebih besar dari 0
const semuaPositive = angka.every((item) => item > 0);
console.log(semuaPositive);


// 2
const umurPeserta = [20, 22, 19, 25, 18];

// Cek apakah semua peserta sudah dewasa (>= 18 tahun)
const semuaDewasa = umurPeserta.every((item) => item >= 18);
console.log(semuaDewasa);
