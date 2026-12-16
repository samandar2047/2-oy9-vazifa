//41
// function bolinsin(katta,kichik) {
//   if (katta % kichik == 0) return true;
//   else return false;
// }
// console.log(bolinsin(12, 21));

//42
// function raqam(son) {
//   return +son;
// }
// console.log(raqam("12"));

//43
// function tortburchakyuzi(son1, son2) {
//   if (son1 * son2 <= 0) return -1;
//   else return son1 * son2;
// }
// console.log(tortburchakyuzi(12, -3));

//44
// function ismFam(x, y) {
//   return `${x}, ${y}`;
// }
// console.log(ismFam("men", "senov"));

//45
// function bug(a) {
//   if (a) return "sad days";
//   else return "it's a good day";
// }
// console.log(bug(false));

//46
// function tushirmassiv(arr, x) {
//   return arr.slice(x);
// }
// console.log(tushirmassiv([1, 2, 3, 4], 1));

//47
// function ovozlar(ovozobj) {
//   return ovozobj.upvotes - ovozobj.downvotes;
// }
// console.log(ovozlar({ upvotes: 12, downvotes: 19 }));

//48
// function negativ(s) {
//   return -s;
// }
// console.log(negativ(5));

//49
// function almash(arr) {
//   let newarr = [];
//   for (let index = 0; index < arr.length; index++) {
//     let element = arr[index];
//     newarr.unshift(element);
//   }
//   return newarr;
// }
// console.log(almash([1, 2, 3, 4, 5]));

//50
// function kino(a, b) {
//   if (a >= 15 && b) return true;
//   else return false;
// }
// console.log(kino(15, true));

//51
// function array(arr) {
//   let newarr = [];
//   for (let i of arr) {
//     newarr.push(arr[i - 1] + 1);
//   }
//   return newarr;
// }
// console.log(array([1, 2, 3, 4, 5]));

//52
// ism = "doniyor";
// familya = "olimov";
// console.log(`${ism} ${familya}`);

// 53
// var holatiYaxshimi = true;
// var holati = holatiYaxshimi ? "yaxshi" : "yaxshi emas";
// console.log(holati);

// // 54
// function sozUzunligi(str) {
//     return str.length % 2 === 0;
// }
// console.log(sozUzunligi("apples"));
// console.log(sozUzunligi("pears"));
// console.log(sozUzunligi("cherry"));

// // 55
// function daraja(x, y) {
//     return x ** y;
// }
// console.log(daraja(5, 5));
// console.log(daraja(10, 10));
// console.log(daraja(3, 3));

// // 56
// function songiElement(arr) {
//     return arr[arr.length - 1];
// }
// console.log(songiElement([1, 2, 3]));
// console.log(songiElement(["cat", "dog", "duck"]));
// console.log(songiElement([true, false, true]));

// // 57
// function kabisa(yil) {
//     return (yil % 400 === 0 || yil % 4 === 0 && yil % 100 !== 0);
// }
// console.log(kabisa(2020));
// console.log(kabisa(2021));
// console.log(kabisa(1968));

// // 58
// function soz(word) {
//     return word.slice(1);
// }
// console.log(soz("apple"));
// console.log(soz("cherry"));
// console.log(soz("plum"));

// // 59
// function teskariBool(bool) {
//     return !bool;
// }
// console.log(teskariBool(true));
// console.log(teskariBool(false));

// // 60
// function juftMiToqmi(son) {
//     if (son % 2 === 0) {
//         return "juft";
//     } else {
//         return "toq";
//     }
// }
// console.log(juftMiToqmi(3));
// console.log(juftMiToqmi(146));
// console.log(juftMiToqmi(19));

// // 61
// function qutilar(n) {
//     return n * n;
// }
// console.log(qutilar(1));
// console.log(qutilar(2));
// console.log(qutilar(0));

// // 62
// function arrayToString(arr) {
//     return arr.join("");
// }
// console.log(arrayToString([1, 2, 3, 4, 5, 6]));
// console.log(arrayToString(["a", "b", "c", "d", "e", "f"]));
// console.log(arrayToString([1, 2, 3, "a", "s", "dAAAA"]));

// // 63
// function birlash(arr1, arr2) {
//     return arr1.concat(arr2);
// }
// console.log(birlash([1, 3, 5], [2, 6, 8]));
// console.log(birlash([7, 8], [10, 9, 1, 1, 2]));
// console.log(birlash([4, 5, 1], [3, 3, 3, 3, 3]));

// // 64
// function topIndex(arr, str) {
//     return arr.indexOf(str);
// }
// console.log(topIndex(["hi", "edabit", "fgh", "abc"], "fgh"));
// console.log(topIndex(["Red", "blue", "Blue", "Green"], "blue"));
// console.log(topIndex(["a", "g", "y", "d"], "d"));
// console.log(topIndex(["Pineapple", "Orange", "Grape", "Apple"], "Pineapple"));

// // 65
// function arrElement(arr, index) {
//     return arr[Math.floor(index)];
// }
// console.log(arrElement([1, 2, 3, 4, 5, 6], 10 / 2));
// console.log(arrElement([1, 2, 3, 4, 5, 6], 8.0 / 2));
// console.log(arrElement([1, 2, 3, 4], 6.535355314 / 2));

// // 66
// function namuna(arr) {
//     var yigindi = 0;

//     for (var i = 0; i < arr.length; i++) {
//         yigindi += arr[i];
//     }

//     return yigindi;
// }
// console.log(namuna([1, 2, 3, 4, 5]));
// console.log(namuna([-1, 0, 1]));
// console.log(namuna([0, 4, 8, 12]));

// // 67
// function sozSon(soz) {
//     if (soz === "bir") return 1;
//     if (soz === "ikki") return 2;
//     if (soz === "uch") return 3;
//     if (soz === "to'rt") return 4;
//     if (soz === "besh") return 5;
//     if (soz === "olti") return 6;
//     if (soz === "yetti") return 7;
//     if (soz === "sakkiz") return 8;
//     if (soz === "to'qqiz") return 9;
//     if (soz === "nol") return 0;
// }
// console.log(sozSon("bir"));
// console.log(sozSon("ikki"));
// console.log(sozSon("uch"));

// // 68
// function bormi(arr, son) {
//     for (var i = 0; i < arr.length; i++) {
//         if (arr[i] === son) {
//             return true;
//         }
//     }
//     return false;
// }
// console.log(bormi([1, 2, 3, 4, 5], 3));
// console.log(bormi([1, 1, 2, 1, 1], 3));
// console.log(bormi([5, 5, 5, 6], 5));
// console.log(bormi([], 5));

// // 69
// function sonString(arr) {
//     var yangi = [];

//     for (var i = 0; i < arr.length; i++) {
//         yangi.push(String(arr[i]));
//     }

//     return yangi;
// }
// console.log(sonString([1, 2, "a", "b"]));
// console.log(sonString(["abc", 123, "def", 456]));
// console.log(sonString([1, 2, 3, 17, 24, 3, "a", "123b"]));
// console.log(sonString([]));

// // 70
// function kubikchalar(n) {
//     return 6 * n * n;
// }
// console.log(kubikchalar(1));
// console.log(kubikchalar(2));
// console.log(kubikchalar(3));
