const penghuni = ["Budi", "Siti", "Andi"];

penghuni.forEach(nama => {
    console.log(nama);
});

const harga = [10000, 20000, 30000];

const hargaBaru = harga.map(harga => {
    return harga * 2;
});
console.log(hargaBaru);