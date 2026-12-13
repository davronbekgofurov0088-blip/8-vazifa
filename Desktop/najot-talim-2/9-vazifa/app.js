
// 40. Rekursiya orqali string uzunligini aniqlash
function uzunlik(str) {
    if (str === "") {
        return 0;
    }
    return 1 + uzunlik(str.slice(1));
}
console.log(uzunlik("apple"));
console.log(uzunlik("make"));
console.log(uzunlik("a"));
console.log(uzunlik(""));


// 41. Bo'linishini tekshirish
function bolinsin(x, y) {
    return x % y === 0;
}
console.log(bolinsin(98, 7));
console.log(bolinsin(85, 4));


// 42. Stringni Numberga aylantirish
function raqam(str) {
    return Number(str);
}
console.log(raqam("6"));
console.log(raqam("1000"));
console.log(raqam("12"));


// 43. To'rtburchak yuzini hisoblash
function tortYuzi(a, b) {
    if (a <= 0 || b <= 0) {
        return -1;
    }
    return a * b;
}
console.log(tortYuzi(3, 4));
console.log(tortYuzi(10, 11));
console.log(tortYuzi(-1, 5));
console.log(tortYuzi(0, 2));


// 44. Ism va familiyani almashtirish
function ismFam(ism, familiya) {
    return `${familiya}, ${ism}`;
}
console.log(ismFam("First", "Last"));
console.log(ismFam("John", "Doe"));
console.log(ismFam("Mary", "Jane"));


// 45. Boolean qiymatni stringga aylantirish
function bug(value) {
    if (value === true) {
        return "sad days";
    } else {
        return "it's a good day";
    }
}
console.log(bug(true));
console.log(bug(false));


// 46. Massiv boshidan elementlarni tushirish
function tushirMassiv(arr, tushirishSoni) {
    return arr.slice(tushirishSoni);
}
console.log(tushirMassiv([1, 2, 3], 1));
console.log(tushirMassiv([1, 2, 3], 2));
console.log(tushirMassiv([1, 2, 3], 5));
console.log(tushirMassiv([1, 2, 3], 0));


// 47. Ovozlar natijasini hisoblash
function ovozlar(ovozObj) {
    return ovozObj.upvotes - ovozObj.downvotes;
}
console.log(ovozlar({ upvotes: 13, downvotes: 0 }));
console.log(ovozlar({ upvotes: 2, downvotes: 33 }));
console.log(ovozlar({ upvotes: 132, downvotes: 132 }));


// 48. Sonning negativini qaytarish
function negativ(son) {
    return -Math.abs(son);
}
console.log(negativ(4));
console.log(negativ(15));
console.log(negativ(-4));
console.log(negativ(0));


// 49. Massivni teskari qilish
function almash(arr) {
    let yangi = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        yangi.push(arr[i]);
    }

    return yangi;
}
console.log(almash([1, 2, 3, 4]));
console.log(almash([9, 9, 2, 3, 4]));
console.log(almash([]));


// 50. Kinoteatrga kirish
function kinogaKirish(yosh, otaOna) {
    return yosh >= 15 || otaOna === true;
}
console.log(kinogaKirish(14, true));
console.log(kinogaKirish(14, false));
console.log(kinogaKirish(16, false));


// 51. Massiv elementlariga 1 qo'shish
function oshir1ga(arr) {
    return arr.map(son => son + 1);
}
console.log(oshir1ga([0, 1, 2, 3]));
console.log(oshir1ga([2, 4, 6, 8]));
console.log(oshir1ga([-1, -2, -3, -4]));


// 52. Template string
var ism = "Donyor";
var familiya = "Olimov";
var natija = `${ism} ${familiya}`;
console.log(natija);


// 53. Ternary operator
var holatiYaxshimi = true;
var holati = holatiYaxshimi ? "yaxshi" : "yaxshi emas";
console.log(holati);


// 54. String uzunligi juft yoki toqligini aniqlash
function sozUzunligi(str) {
    return str.length % 2 === 0;
}
console.log(sozUzunligi("apples"));
console.log(sozUzunligi("pears"));
console.log(sozUzunligi("cherry"));


// 55. Sonni darajaga ko'tarish
function daraja(x, y) {
    return x ** y;
}
console.log(daraja(5, 5));
console.log(daraja(10, 10));
console.log(daraja(3, 3));


// 56. Massivning oxirgi elementini qaytarish
function songiElement(arr) {
    return arr[arr.length - 1];
}
console.log(songgiElement([1, 2, 3]));
console.log(songgiElement(["cat", "dog", "duck"]));
console.log(songgiElement([true, false, true]));


// 57. Kabisa yilini aniqlash
function kabisa(yil) {
    return yil % 400 === 0 || (yil % 4 === 0 && yil % 100 !== 0);
}
console.log(kabisa(2020));
console.log(kabisa(2021));
console.log(kabisa(1968));


// 58. So'zning birinchi harfini olib tashlash
function soz(word) {
    return word.slice(1);
}
console.log(soz("apple"));
console.log(soz("cherry"));
console.log(soz("plum"));


// 59. Boolean qiymatini teskarisiga o'zgartirish
function teskariBool(bool) {
    return !bool;
}
console.log(teskariBool(true));
console.log(teskariBool(false));


// 60. Son juft yoki toqligini aniqlash
function juftMiToqmi(son) {
    if (son % 2 === 0) {
        return "juft";
    } else {
        return "toq";
    }
}
console.log(juftMiToqmi(3));
console.log(juftMiToqmi(146));
console.log(juftMiToqmi(19));


// 61. Qutilar sonini hisoblash
function qutilar(n) {
    return n * n;
}
console.log(qutilar(1));
console.log(qutilar(2));
console.log(qutilar(0));


// 62. Massiv elementlarini bitta string qilish
function arrayToString(arr) {
    return arr.join("");
}
console.log(arrayToString([1, 2, 3, 4, 5, 6]));
console.log(arrayToString(["a", "b", "c", "d", "e", "f"]));
console.log(arrayToString([1, 2, 3, "a", "s", "dAAAA"]));


// 63. Ikkita massivni birlashtirish
function birlash(arr1, arr2) {
    return arr1.concat(arr2);
}
console.log(birlash([1, 3, 5], [2, 6, 8]));
console.log(birlash([7, 8], [10, 9, 1, 1, 2]));
console.log(birlash([4, 5, 1], [3, 3, 3, 3, 3]));


// 64. Elementning indexini topish
function topIndex(arr, str) {
    return arr.indexOf(str);
}
console.log(topIndex(["hi", "edabit", "fgh", "abc"], "fgh"));
console.log(topIndex(["Red", "blue", "Blue", "Green"], "blue"));
console.log(topIndex(["a", "g", "y", "d"], "d"));
console.log(topIndex(["Pineapple", "Orange", "Grape", "Apple"], "Pineapple"));


// 65. Berilgan indexdagi elementni qaytarish
function arrElement(arr, index) {
    return arr[Math.floor(index)];
}
console.log(arrElement([1, 2, 3, 4, 5, 6], 10 / 2));
console.log(arrElement([1, 2, 3, 4, 5, 6], 8.0 / 2));
console.log(arrElement([1, 2, 3, 4], 6.535355314 / 2));


// 66. Massiv elementlari yig'indisini hisoblash
function namuna(arr) {
    return arr.reduce((sum, son) => sum + son, 0);
}
console.log(namuna([1, 2, 3, 4, 5]));
console.log(namuna([-1, 0, 1]));
console.log(namuna([0, 4, 8, 12]));


// 67. So'z ko'rinishidagi sonni raqamga aylantirish
function sozSon(soz) {
    let sonlar = {
        "nol": 0,
        "bir": 1,
        "ikki": 2,
        "uch": 3,
        "to'rt": 4,
        "besh": 5,
        "olti": 6,
        "yetti": 7,
        "sakkiz": 8,
        "to'qqiz": 9
    };

    return sonlar[soz];
}
console.log(sozSon("bir"));
console.log(sozSon("ikki"));
console.log(sozSon("uch"));


// 68. Massiv ichida son borligini tekshirish
function bormi(arr, son) {
    return arr.includes(son);
}
console.log(bormi([1, 2, 3, 4, 5], 3));
console.log(bormi([1, 1, 2, 1, 1], 3));
console.log(bormi([5, 5, 5, 6], 5));
console.log(bormi([], 5));


// 69. Massivdagi barcha elementlarni stringga aylantirish
function sonString(arr) {
    return arr.map(element => String(element));
}
console.log(sonString([1, 2, "a", "b"]));
console.log(sonString(["abc", 123, "def", 456]));
console.log(sonString([1, 2, 3, 17, 24, 3, "a", "123b"]));
console.log(sonString([]));


// 70. Kubikchalar sonini hisoblash
function kubikchalar(n) {
    return 6 * n * n;
}
console.log(kubikchalar(1)); // 6
console.log(kubikchalar(2)); // 24
console.log(kubikchalar(3)); // 54
