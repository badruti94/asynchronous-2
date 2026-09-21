const numbers = [10, 20, 40, 30];

const total = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(total);

const nilaiTertinggi = numbers.reduce((acc, curr) => acc > curr ? acc : curr, numbers[0]);
console.log(nilaiTertinggi);

const orang = [
    { nama: "Budi", peran: "Developer" },
    { nama: "Siti", peran: "Designer" },
    { nama: "Andi", peran: "Developer" }
];
const dikelompokkan = orang.reduce((acc, curr) => {
    const peran = curr.peran;
    if (!acc[peran]) {
        acc[peran] = [];
    }
    acc[peran].push(curr.nama);
    return acc;
}, {});
console.log(dikelompokkan);

const buah = ["apel", "pisang", "apel", "jeruk", "pisang", "apel"];
const hitungBuah = buah.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
}, {});
console.log(hitungBuah);

const arrayBertingkat = [[1, 2], [3, 4], [5, 6]];
console.log(arrayBertingkat.reduce((acc, curr) => acc.concat(curr), []));

const transactions = [
    { type: 'income', amount: 100 },
    { type: 'expense', amount: 50 },
    { type: 'income', amount: 200 }
];

const totalIncome = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);
console.log(totalIncome);

const sum = (...numbers) => numbers.reduce((acc, curr) => acc + curr,0);
console.log(sum(1,2,3));
