const user = prompt(`Ismingizni kiriting`);
let birthYear = +prompt(`Tug'ilgan yilingizni kiriting`);
let currentYear = +prompt(`Hozirgi yilni kiriting`);

while (isNaN(birthYear) || isNaN(currentYear)) {
    birthYear = +prompt(`Iltimos, tug'ilgan yilingizni SON ko'rinishida kiriting`);
    currentYear = +prompt(`Iltimos, hozirgi yilni SON ko'rinishida kiriting`);
}

let box = "";

box = currentYear - birthYear;

alert(`${user} ${box} yoshda`);














function randomMisol(sanoq, hozirgi) {
    if (hozirgi > sanoq) {
        console.log(`Misollar tugadi`);
        return;
    }

    let num1 = Math.floor(Math.random() * 50) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let amal = Math.floor(Math.random() * 4) + 1;

    let savol = "";
    let togriJavob = 0;

    if (amal === 1) {
        savol = `${num1} + ${num2}`;
        togriJavob = num1 + num2;
    } else if (amal === 2) {
        savol = `${num1} - ${num2}`;
        togriJavob = num1 - num2;
    } else if (amal === 3) {
        savol = `${num1} * ${num2}`;
        togriJavob = num1 * num2;
    } else {
        savol = `${num1} / ${num2}`;
        togriJavob = Math.floor(num1 / num2);
    }

    let javob = +prompt(`Misol ${hozirgi}:${savol}`);

    if (javob === togriJavob) {
        console.log(`${hozirgi}-misol: Javobingiz To'g'ri - ${togriJavob}`);
    } else {
        console.log(`${hozirgi}-misol: Javobingiz Notog'ri - ${javob}. To'g'ri javob - ${togriJavob}`);
    }

    randomMisol(sanoq, hozirgi + 1);
}


let misollarSoni = +prompt("Nechta misol ishlamoqchisiz?");
randomMisol(misollarSoni, 1);