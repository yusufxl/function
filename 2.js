// function str() {
//     let nechta = +prompt("Qancha misol ishlamoqchisiz?");
//     let togri = 0;

//     for (let i = 0; i < nechta; i++) {

//         let son1 = Math.floor(Math.random() * 10) + 1;
//         let son2 = Math.floor(Math.random() * 10) + 1;
//         let amal = Math.floor(Math.random() * 4);

//         let belgi = "";
//         let javob = 0;

//         if (amal == 0) {
//             belgi = "+";
//             javob = son1 + son2;
//         } else if (amal == 1) {
//             belgi = "-";
//             javob = son1 - son2;
//         } else if (amal == 2) {
//             belgi = "*";
//             javob = son1 * son2;
//         } else {
//             belgi = "/";
//             javob = Math.floor(son1 / son2);
//         }

//         let javob1 = +prompt(`${son1} ${belgi} ${son2} = ?`);

//         if (javob1 == javob) {
//             console.log(`Sizning javob to'g'ri - ${javob}`);
//             togri++;
//         } else {
//             console.log(`Sizning javob noto'g'ri - ${javob1}! To'g'ri javob - ${javob}`);
//         }
//     }
// }
// str();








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
        console.log(`${hozirgi}-misol: To'g'ri - ${togriJavob}`);
    } else {
        console.log(`${hozirgi}-misol: Notog'ri - ${javob}. To'g'ri javob - ${togriJavob}`);
    }

    randomMisol(sanoq, hozirgi + 1);
}

 
let misollarSoni = +prompt("Nechta misol ishlamoqchisiz?");
randomMisol(misollarSoni, 1);