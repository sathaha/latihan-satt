let makanan;

function orderkebab(callback) {
    console.log("Order Kebab 2");

    setTimeout(() => {
        makanan = "🌯🌯";
        callback(makanan);
    }, 5000);
    console.log("Order Berhasil, silahkan menunggu");
}

function makan() {
    console.log(`Makan ${makanan}`);
}

orderkebab(makan);
console.log("membaca koran sambil menunggu");
