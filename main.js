document.getElementById("btnOne").onclick = () => {
  document.getElementById("printOne").innerHTML =
    document.getElementById("taskOne").value;
};
// End Task 1
document.getElementById("btnTwo").onclick = () => {
  if (
    document.getElementById("taskTwo").value % 3 == 0 &&
    document.getElementById("taskTwo").value % 4 == 0
  ) {
    document.getElementById("printTwo").innerHTML =
      "YES ,the Number can devide by 3 & 4";
  } else if (
    document.getElementById("taskTwo").value % 3 != 0 ||
    document.getElementById("taskTwo").value % 4 != 0
  ) {
    document.getElementById("printTwo").innerHTML =
      "NO ,the Number can not devide by 3 & 4";
  } else {
    document.getElementById("printTwo").innerHTML = "Enter your Number ";
  }
};
// End Task 2
document.getElementById("btnThree").onclick = () => {
  if (
    +document.getElementById("num1").value >
    +document.getElementById("num2").value
  ) {
    document.getElementById("printThree").innerHTML = `Your numbers is ${
      document.getElementById("num1").value
    } , ${document.getElementById("num2").value} , then the max num is ${
      document.getElementById("num1").value
    }`;
  } else if (
    +document.getElementById("num1").value <
    +document.getElementById("num2").value
  ) {
    document.getElementById("printThree").innerHTML = `Your numbers is ${
      document.getElementById("num1").value
    } , ${document.getElementById("num2").value} , then the max num is ${
      document.getElementById("num2").value
    }`;
  } else {
    document.getElementById("printThree").innerHTML = `Your numbers is ${
      document.getElementById("num1").value
    } , ${document.getElementById("num2").value} is the same number`;
  }
};
// End Task 3
document.getElementById("btn4").onclick = () => {
  if (+document.getElementById("numTask4").value >= 0) {
    document.getElementById("print4").innerHTML = `Your numbers is positive`;
  } else {
    document.getElementById("print4").innerHTML = `Your numbers is negative`;
  }
};
// End Task 4
let number_1 = document.getElementById("num1Task5");
let number_2 = document.getElementById("num2Task5");
let number_3 = document.getElementById("num3Task5");
let print5max = document.getElementById("print5max");
let print5min = document.getElementById("print5min");

document.getElementById("btn5").onclick = () => {
  if (+number_1.value > +number_2.value && +number_1.value > +number_3.value) {
    print5max.innerHTML = `Max num is ${number_1.value}`;
    if (+number_2.value > +number_3.value) {
      print5min.innerHTML = `Min num is ${number_3.value}`;
    } else {
      print5min.innerHTML = `Min num is ${number_2.value}`;
    }
  } else if (
    +number_2.value > +number_1.value &&
    +number_2.value > +number_3.value
  ) {
    print5max.innerHTML = `Max num is ${number_2.value}`;
    if (+number_1.value > +number_3.value) {
      print5min.innerHTML = `Min num is ${number_3.value}`;
    } else {
      print5min.innerHTML = `Min num is ${number_1.value}`;
    }
  } else if (
    +number_3.value > +number_1.value &&
    +number_3.value > +number_2.value
  ) {
    print5max.innerHTML = `Max num is ${number_3.value}`;
    if (+number_3.value > +number_2.value) {
      print5min.innerHTML = `Min num is ${number_2.value}`;
    } else {
      print5min.innerHTML = `Min num is ${number_3.value}`;
    }
  }
};
// End Task 5
document.getElementById("btn6").onclick = () => {
  if (+document.getElementById("numTask6").value % 2 == 0) {
    document.getElementById("print6").innerHTML = `Your numbers is even`;
  } else {
    document.getElementById("print6").innerHTML = `Your numbers is odd`;
  }
};
// End Task 6
document.getElementById("btn7").onclick = () => {
  let char = document.getElementById("charTask7").value;
  if ("aeiou".includes(char)) {
    document.getElementById("print7").innerHTML = `Your char is vowel`;
  } else {
    document.getElementById("print7").innerHTML = `Your char is constant`;
  }
};
// End Task 7
document.getElementById("btn8").onclick = () => {
  let nums = document.getElementById("numTask8").value;
  document.getElementById("print8").innerHTML = "";

  for (let i = 1; i <= +nums; i++) {
    if (i != +nums) {
      document.getElementById("print8").innerHTML += `${i} , `;
    } else if (i == +nums) {
      document.getElementById("print8").innerHTML += `${i} `;
    }
  }
};
// End Task 8
document.getElementById("btn9").onclick = () => {
  let nums = document.getElementById("numTask9").value;
  document.getElementById("print9").innerHTML = "";

  for (let i = 1; i <= 12; i++) {
    document.getElementById("print9").innerHTML += `${i} * ${nums} =  ${
      +nums * i
    } <br />`;
  }
};
// End Task 9
document.getElementById("btn10").onclick = () => {
  let nums2 = document.getElementById("numTask10").value;
  document.getElementById("print10").innerHTML = "";

  for (let i = 1; i <= +nums2; i++) {
    if (i % 2 == 0) {
      document.getElementById("print10").innerHTML += `${i}  `;
    }
  }
};
// End Task 10
document.getElementById("btn11").onclick = () => {
  let base = document.getElementById("numBase").value;
  let power = document.getElementById("numPower").value;
  document.getElementById("Base").innerHTML = "";
  document.getElementById("Power").innerHTML = "";
  document.getElementById("print11").innerHTML = "";

  document.getElementById("Base").innerHTML = base;
  document.getElementById("Power").innerHTML = power;
  document.getElementById("print11").innerHTML = `= ${base ** power}`;
};
// End Task 11
document.getElementById("btn12").onclick = () => {
  let subject1 = document.getElementById("subject1").value;
  let subject2 = document.getElementById("subject2").value;
  let subject3 = document.getElementById("subject3").value;
  let subject4 = document.getElementById("subject4").value;
  let subject5 = document.getElementById("subject5").value;

  let sum = +subject1 + +subject2 + +subject3 + +subject4 + +subject5;
  document.getElementById(
    "print12"
  ).innerHTML = `The total mark is ${sum} , the average is ${
    sum / 5
  } and the percentage is ${(sum / 500) * 100} %`;
};
// End Task 12
document.getElementById("btn13").onclick = () => {
  let month = document.getElementById("month").value;
  document.getElementById("print13").innerHTML = "";

  if (
    month == 1 ||
    month == 3 ||
    month == 5 ||
    month == 7 ||
    month == 8 ||
    month == 10 ||
    month == 12
  ) {
    document.getElementById("print13").innerHTML = `Month ${
      document.getElementById("month").value
    } has 31 days`;
  } else if (month == 4 || month == 6 || month == 9 || month == 11) {
    document.getElementById("print13").innerHTML = `Month ${
      document.getElementById("month").value
    } has 30 days`;
  } else if (month == 2) {
    document.getElementById("print13").innerHTML = `Month ${
      document.getElementById("month").value
    } has 29 days`;
  } else {
    document.getElementById(
      "print13"
    ).innerHTML = `Enter correct month number (1-12) `;
  }
};
// End Task 13
document.getElementById("btn14").onclick = () => {
  let subject12 = document.getElementById("subject12").value;
  let subject22 = document.getElementById("subject22").value;
  let subject32 = document.getElementById("subject32").value;
  let subject42 = document.getElementById("subject42").value;
  let subject52 = document.getElementById("subject52").value;

  let per =
    ((+subject12 + +subject22 + +subject32 + +subject42 + +subject52) / 500) *
    100;

  if (per <= 100 && per >= 90) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is A`;
  } else if (per >= 80 && per < 90) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is B`;
  } else if (per >= 70 && per < 80) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is C`;
  } else if (per >= 60 && per < 70) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is D`;
  } else if (per >= 40 && per < 60) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is E`;
  } else if (per < 40 && per >= 0) {
    document.getElementById(
      "print14"
    ).innerHTML = `Your percentage is ${per}% and your grade is F`;
  } else {
    document.getElementById("print14").innerHTML = "enter correct marks";
  }
};

// SWITCH CASE
// TASK 1
document.getElementById("btnSC1").onclick = () => {
  let monthSC = document.getElementById("monthSC1").value;
  document.getElementById("printSC1").innerHTML = "";

  switch (+monthSC) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      document.getElementById("printSC1").innerHTML = `Month ${
        document.getElementById("month").value
      } has 31 days`;
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      document.getElementById("printSC1").innerHTML = `Month ${
        document.getElementById("month").value
      } has 30 days`;
      break;
    case 2:
      document.getElementById("printSC1").innerHTML = `Month ${
        document.getElementById("month").value
      } has 29 days`;
      break;

    default:
      document.getElementById("printSC1").innerHTML = `Invalid month number`;
      break;
  }
};
// Task 2
document.getElementById("btnSC2").onclick = () => {
  let charSC = document.getElementById("charTaskSC2").value;
  switch (charSC) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      document.getElementById("printSC2").innerHTML = `Your char is vowel`;
      break;
      
    default:
      document.getElementById("printSC2").innerHTML = `Your char is constant`;
      break;
  }
};
// Task 3
document.getElementById("btnSC3").onclick = () => {
  let number1SC3 = +document.getElementById("number1SC3").value;
  let number2SC3 = +document.getElementById("number2SC3").value;
  switch (true) {
    case number1SC3 > number2SC3:
      document.getElementById("printSC3").innerHTML = ` ${number1SC3} is max`;
      break;
    case number1SC3 < number2SC3:
      document.getElementById("printSC3").innerHTML = ` ${number2SC3} is max`;
      break;
      
    default:
      document.getElementById("printSC3").innerHTML = `equal`;
      break;
  }
};
// Task 4
document.getElementById("btnSC4").onclick = () => {
  let numberSC4 = +document.getElementById("numberSC4").value;
  switch (true) {
    case numberSC4 % 2 == 0:
      document.getElementById("printSC4").innerHTML = ` even`;
      break;
      
    default:
      document.getElementById("printSC4").innerHTML = `odd`;
      break;
  }
};
// Task 5
document.getElementById("btnSC5").onclick = () => {
  let numberSC5 = +document.getElementById("numberSC5").value;
  switch (true) {
    case numberSC5 > 0:
      document.getElementById("printSC5").innerHTML = ` positive`;
      break;
    case numberSC5 < 0:
      document.getElementById("printSC5").innerHTML = ` negative`;
      break;
      
    default:
      document.getElementById("printSC5").innerHTML = `zero`;
      break;
  }
};
// Task 6
document.getElementById("btnSC6").onclick = () => {
  let calc1 = +document.getElementById("calc1").value;
  let calc2 = +document.getElementById("calc2").value;
  let operation = document.getElementById("operation").value;
  switch (operation) {
    case "+":
      document.getElementById("printSC6").innerHTML = ` ${calc1 + calc2}`;
      break;
    case "-":
      document.getElementById("printSC6").innerHTML = ` ${calc1 - calc2}`;
      break;
    case "*":
      document.getElementById("printSC6").innerHTML = ` ${calc1 * calc2}`;
      break;
    case "/":
      document.getElementById("printSC6").innerHTML = ` ${calc1 / calc2}`;
      break;
    case "%":
      document.getElementById("printSC6").innerHTML = ` ${calc1 % calc2}`;
      break;
    
    default:
      document.getElementById("printSC6").innerHTML = `invalid operation`;
      break;
  }
};
// really calculator visit (https://mohamedabdelhameid.github.io/calculator)