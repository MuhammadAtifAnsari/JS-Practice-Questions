console.log('============================ Q No.1 =========================');

let userName = 'Muhammad Atif Ansari';
console.log(userName);


console.log('============================ Q No.2 =========================');
let age = 18;
if (age >= 18) {
    console.log('you can vote');
} else {
    console.log('you can not vote');
}
// alternative
// let res = age >= 18 ? 'you can vote' : 'you can not vote';
// console.log(res);


console.log('============================ Q No.3 =========================');
function greet(name) {
    let user = name;
    console.log('welcome',user);
    
}
greet('Atif');
greet('anas');


console.log('============================ Q No.4 =========================');
let arr = ['HTML','CSS','JS'];
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}


console.log('============================ Q No.5 =========================');
let number = 6;
if (number % 2 === 0) {
    console.log(number,'is even');
} else {
    console.log(number,'is odd');
}


console.log('============================ Q No.6 =========================');
let strLength = 'atif';
console.log("str length of 'atif' is" ,strLength.length);


console.log('============================ Q No.7 =========================');
let a = 10;
let b = 20;
if (a > b) {
    console.log(a, 'is greater');
}
else if (b > a) {
    console.log(b, 'is greater');
}


console.log('============================ Q No.8 =========================');
let temp = 40;
if (temp > 30) {
    console.log(temp,'C Hot');
} else {
    console.log(temp,'C Cool');
    
}


console.log('============================ Q No.9 =========================');
let firstName = 'Muhammad Atif';
let lastName = 'Ansari';
console.log('fullname =>', firstName + ' ' + lastName);


console.log('============================ Q No.10 =========================');
let num = -1;
if (num == 0) {
    console.log('Zero');
} 
else if (num < 0) {
    console.log('Negative number');
}
else {
    console.log('Positive number');
}


console.log('============================ Q No.11 =========================');
let name = 'atif';
console.log('uppercase =>',name.toUpperCase());


console.log('============================ Q No.12 =========================');
let moduluo3 = 1;
if (moduluo3 % 3 === 0) {
    console.log('Number is divisible by 3');
} else {
    console.log('Number is not divisible by 3');
}


console.log('============================ Q No.13 =========================');
let colorArray = ['red','green','blue','black'];
console.log('2nd color of array =>',colorArray[1]);


console.log('============================ Q No.14 =========================');
function multiply (a, b) {
    let result = a * b;
    console.log('multiplication of 2 numbers =>', result);;
}
multiply(3,4);
multiply(3,9);


console.log('============================ Q No.15 =========================');
let string = 'atif ansari';
console.log(string.length);

if (string.length > 5) {
    console.log(`${string}, string value => ${string.length}, is greater than 5`);  
} else {
    console.log(`${string}, string value => ${string.length}, is less than 5`);  
    console.log(`${string}, string value => ${string.length}, is less than 5`);  
}


console.log('============================ Q No.16 =========================');
let studentObj = {
    name: 'muhammad atif ansari',
    age: 21,
}
console.log(studentObj.name);
console.log(studentObj.age);


console.log('============================ Q No.17 =========================');
let brand = 'toyota';
let carObj = {
    brand,
    color: 'black',
    model: 2030,
}
console.log('brand name only =>',carObj.brand);


console.log('============================ Q No.18 =========================');
let userObj = {
    userName: 'atif',
    email: 'abcd@gmail.com',
}
console.log('Welcome:', userObj.userName);
console.log('Email:', userObj.email);



console.log('============================ Q No.19 =========================');
let stdObj = {
    name: 'farhan',
    age: 31,
}
stdObj.age = 50;
console.log(stdObj);


console.log('============================ Q No.20 =========================');
let car = {
    brand: 'civic',
    model: 2030,
}
car.color = 'blue';
console.log(car);


console.log('============================ Q No.21 =========================');
let stdArr = [
    {name: 'atif', age: 21,},
    {name: 'akbar', age: 22,},
    {name: 'ahsan', age: 23,},
];
console.log(stdArr[0].name);


console.log('============================ Q No.22 =========================');
let arrOfStd = [
    {name: 'atif', age: 21},
    {name: 'ahsan', age: 21},
    {name: 'asad', age: 21},
];
for (let i=0; i<arrOfStd.length; i++) {
    console.log(arrOfStd[i].name);
}


console.log('============================ Q No.23 =========================');
function add(a,b) {
    return a+b;
}
let resSum = add(2,4);
console.log(resSum);


console.log('============================ Q No.24 =========================');
let user = {
    name: 'atif',
    address: {
        city: 'karachi',
        country: 'pakistan',
    }
}
console.log('city =>',user?.address?.city);


console.log('============================ Q No.25 =========================');
let arrOfObj = [
    {name:'furqan', age:12},
    {name:'adnan', age:21},
    {name:'rehman', age:50},
];

// let filterName = arrOfObj.filter((age) => age.age > 20 );
// console.log(filterName);

// console.log(arrOfObj[i].name);
for (let i=0; i<arrOfObj.length; i++) {
    if (arrOfObj[i].age > 20) {
        console.log(arrOfObj[i].name);
    } 
}


console.log('============================ Q No.26 =========================');
let user1 = {
    name: 'atif',
    email: 'abc@gmail.com',
}
function showUser(user1) {
    console.log('name:',user1.email);
    console.log('email:',user1.name);
    
}
showUser(user1);


console.log('============================ Q No.27 =========================');
let fruitsArr = ['apple','mango','papaya'];
fruitsArr.push('orange');
console.log(fruitsArr);
fruitsArr.pop();
console.log(fruitsArr);
fruitsArr.shift();
console.log(fruitsArr);
fruitsArr.unshift('banana');
console.log(fruitsArr);
