const prompt = require("prompt-sync")({ sigint: true });
let namaDepan = prompt("Enter your first name: ", "Sample");
let namaBelakang = prompt("Enter your last name: ", "Sample");
let thnlahir = prompt("Enter your born year: ", "1984");
let fullname = namaDepan + " " + namaBelakang;
console.log("Hello " + fullname + "! You were born in " + thnlahir + ".");
