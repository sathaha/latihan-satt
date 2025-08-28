// cara membuat object dengan construtcor function

function SuperBike(brand, model, color, cc ) {
    this.brand = brand;
    this.model = model;
    this.color = color;
    this.cc = cc;
    this.greet = function () {
        console.log("Hello " + this.brand);
    }
}
let john = new person("Ducati", "Desmosedici GP24", "Red", 1000);
console.log("person brand : " + john.brand);
console.log("person model : " + john.model);
console.log("person color : " + john.color);
console.log("person cc : " + john.cc);
john.greet();