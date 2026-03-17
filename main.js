//Sonning kvadratini topish
function  kvadrat() {
    let son = Number ( prompt("Son kiriting:"));
    let kvadrat = son * son;
}
 console.log(kvadrat);


 //Juft yoki toq ekanligini aniqlash
function juftToq() {
    let son = Number ( prompt("Son kiriting:"));
    if (son % 2 == 0) {
        console.log("Juft son");
    } else {
        console.log("Toq son");
    }
}
console.log(juftToq());


// Uchta sondan eng kattasini top
function engKatta() {
    let a = Number ( prompt("Son kiriting:"));
    let b = Number ( prompt("Son kiriting:"));
    let c = Number ( prompt("Son kiriting:"));
    if (a > b && a > c) {
        console.log(a);
    } else if (b > a && b > c) {
        console.log(b);
    } else {
        console.log(c);
    }
}
console.log(engKatta());


//Ikki yoki undan kop sonlar yigindisi
function yigindi() {
    let sonlar = prompt("Sonlarni vergul bn kiriting ( masalan : 1,2,3,4):");
    let arr = sonlar.split(",") .map(Number);
    let yigindi = 0;
    for (let i = 0; i < arr.length; i++) {
        yigindi += arr[i];
    }
    console.log(yigindi);
}
console.log(yigindi());