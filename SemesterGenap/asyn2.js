let Diamond;

function orderDiamondEpep(callback) {
    console.log("Order DM EPEP 10000");

    setTimeout(() => {
        Diamond = "💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎💎";
        callback(Diamond);
    }, 5000);
    console.log("Order Berhasil, silahkan menunggu");
}

function DiamondEpep() {
    console.log(`DiamondEpep ${Diamond}`);
}

orderDiamondEpep (DiamondEpep);
console.log("menonton sex sambil menunggu");
