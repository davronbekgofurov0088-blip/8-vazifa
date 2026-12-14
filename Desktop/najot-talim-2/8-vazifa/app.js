@@ -0,0 +1,293 @@

// 1. Ikkita sonning yig'indisi
function sum(x, y) {
    return x + y;
}


// 2. Minutni sekundga aylantirish
function toSekunds(minutes) {
    return minutes * 60;
}


// 3. Keyingi sonni qaytarish
function nextInteger(int) {
    return int + 1;
}


// 4. Uchburchak yuzini hisoblash
function uchburchakYuzi(asos, balandlik) {
    return (asos * balandlik) / 2;
}


// 5. Yoshni kunlarga aylantirish
function ageToDays(age) {
    return age * 365;
}


// 6. Sonni kubga oshirish
function kub(son) {
    return son * son * son;
}


// 7. Massivning birinchi elementini qaytarish
function firstElement(arr) {
    return arr[0];
}


// 8. Ikkita sonni ko'paytirish
function power(x, y) {
    return x * y;
}


// 9. Soatni sekundga aylantirish
function hourToSekunds(hour) {
    return hour * 3600;
}


// 10. Uchburchakning uchinchi tomonini topish
function uchinchiTomon(tomon1, tomon2) {
    return (tomon1 + tomon2) - 1;
}


// 11. Bo'lishdan qolgan qoldiq
function qoldiq(son1, son2) {
    return son1 % son2;
}


// 12. To'rtburchak perimetrini hisoblash
function turtburchakYuzi(boyi, eni) {
    return 2 * (boyi + eni);
}


// 13. Stringga something qo'shish
function stringQoshish(a) {
    return "something " + a;
}


// 14. Sonning kvadratini topish
function kvadrat(son) {
    return son * son;
}


// 15. Son noldan kichik yoki tengligini tekshirish
function noldan(raqam) {
    return raqam <= 0;
}


// 16. Ichki burchaklar yig'indisi
function ichkiBurchaklar(n) {
    return (n - 2) * 180;
}


// 17. Basketbol ochkolarini hisoblash
function ochkolar(x, y) {
    return (x * 2) + (y * 3);
}


// 18. Ismga Edabit qo'shish
function nameString(name) {
    return name + "Edabit";
}


// 19. Ikkita son yig'indisi 100 dan kichikligini tekshirish
function kichik100dan(x, y) {
    return x + y < 100;
}


// 20. 1 dan n gacha massiv yaratish
function printArray(n) {
    let arr = [];

    for (let i = 1; i <= n; i++) {
        arr.push(i);
    }

    return arr;
}


// 21. Fermadagi hayvonlar oyoqlarini hisoblash
function oyoqlar(tovuq, qoy, sigir) {
    return (tovuq * 2) + (qoy * 4) + (sigir * 4);
}


// 22. AND operatori
function and(x, y) {
    return x && y;
}


// 23. Ikkita qiymat tengligini tekshirish
function tengMi(x, y) {
    return x === y;
}


// 24. Futbol ochkolarini hisoblash
function futbolOchko(yutishlar, duranglar, maglubiyatlar) {
    return (yutishlar * 3) + duranglar;
}


// 25. Soat va minutlarni sekundga aylantirish
function sekundlar(soat, minut) {
    return (soat * 3600) + (minut * 60);
}


// 26. 7 sonini tekshirish
function fun(son) {
    return son === 7;
}


// 27. Qiymat va ma'lumot turini tekshirish
function checkEquality(x, y) {
    return x === y;
}


// 28. Boolean qiymatni stringga aylantirish
function booleanToString(bool) {
    return String(bool);
}


// 29. Arrow function
const arrowFunc = (value) => {
    return value;
};


// 30. Frameler sonini hisoblash
function frameSoni(minut, frame) {
    return minut * 60 * frame;
}


// 31. Matematik ifodani hisoblash
function calc(str) {
    return Function("return " + str)();
}


// 32. Sonlardan biri yoki yig'indisi 10 ga tengligini tekshirish
function teng10(x, y) {
    return x === 10 || y === 10 || x + y === 10;
}


// 33. Masofa uchun kerakli benzin miqdori
function litrMasofa(km) {
    return Math.max(km * 10, 100);
}


// 34. Ikkita sondan kattasini qaytarish
function fun34(x, y) {
    return Math.max(x, y);
}


// 35. Ikkita argumentdan massiv yaratish
function arr(x, y) {
    return [x, y];
}


// 36. Ikkita string uzunligini tekshirish
function tengStrings(str1, str2) {
    return str1.length === str2.length;
}


// 37. String bo'sh yoki bo'sh emasligini tekshirish
function boshStr(str) {
    return str === "";
}


// 38. Son 5 ga bo'linishini tekshirish
function bolinsin5(son) {
    return son % 5 === 0;
}


// 39. Son 100 ga bo'linishini tekshirish
function bolinsin100(son) {
    return son % 100 === 0;
}


// 40. Rekursiya orqali string uzunligini topish
function uzunlik(str) {
    if (str === "") {
        return 0;
    }

    return 1 + uzunlik(str.slice(1));
}


// TESTLAR

console.log(sum(3, 2));
console.log(toSekunds(5));
console.log(nextInteger(9));
console.log(uchburchakYuzi(7, 4));
console.log(ageToDays(20));
console.log(kub(5));
console.log(firstElement([1, 2, 3]));
console.log(power(230, 10));
console.log(hourToSekunds(2));
console.log(uchinchiTomon(8, 10));
console.log(qoldiq(5, 5));
console.log(turtburchakYuzi(6, 7));
console.log(stringQoshish("Bob Jane"));
console.log(kvadrat(9));
console.log(noldan(0));
console.log(ichkiBurchaklar(4));
console.log(ochkolar(7, 5));
console.log(nameString("Matt"));
console.log(kichik100dan(22, 15));
console.log(printArray(6));
console.log(oyoqlar(2, 3, 5));
console.log(and(true, true));
console.log(tengMi(2, 2));
console.log(futbolOchko(3, 4, 2));
console.log(sekundlar(1, 3));
console.log(fun(7));
console.log(checkEquality(1, 1));
console.log(booleanToString(true));
console.log(arrowFunc(3));
console.log(frameSoni(10, 25));
console.log(calc("49/7*2-3"));
console.log(teng10(1, 9));
console.log(litrMasofa(15));
console.log(fun34(3, 7));
console.log(arr(1, 2));
console.log(tengStrings("AB", "CD"));
console.log(boshStr(""));
console.log(bolinsin5(5));
console.log(bolinsin100(1000));
console.log(uzunlik("apple"));
