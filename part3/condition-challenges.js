
let num1 = 15;
let num2 = 8;
console.log("i am upper")

if (num1 > num2) {
    console.log("num1 is greater than num2");
} else {
    console.log("nope, num1 is not greater");
};

console.log("i am always bottom")




let username = "chai";
let anotherUserName = "chai";

if (username == anotherUserName){
    console.log("pick another username");
}else{
    console.log("you can pick this username")
};


// variables check

let score = 8;

if (typeof score === "number") {
    console.log("score is number");
} else {
    console.log("score is not number");
}

let ischaidrink = true;

if(ischaidrink ){
    console.log("Tea ready")
} else {
    console.log("Tea is not ready")
}


let items = ["nksjd","hsjdhsk"];

console.log(items.length);

if(items.length === 0){
    console.log("Array is empty");
} else {
    console.log("Array is not empty")
}


let age = 19;
let text = "you can not drive";

if(age>= 18){
    console.log("you can drive");
};

let hour = 19

if(hour<=18){
    console.log("Good Day")
}else{
    console.log("Good Evening")
}

let text  = (age<18) ? "Minor" : "Adult";
console.log(text)


let ismember = false;

let discount = ismember ? 0.2 :0;

console.log(discount);