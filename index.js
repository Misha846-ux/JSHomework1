//Exercise 1
function ex1(){
    console.log("Exercise 1");
    let name = prompt("Enter your name: ");
    console.log("Hello " + name);
}

//Exercise 2
function ex2(){ 
    console.log("Exercise 2");
    const currentDate = 2025;
    let name;
    while(true){
        name = prompt("Enter your birthday date: ");
        if(Number(name)){
            break;
        }
    }
    
    console.log(currentDate - Number(name));
}

//Exercise 3
function ex3(){ 
    console.log("Exercise 3");
    let length;
    while(true){
        length = prompt("Enter the length of the side of a square: ");
        if(Number(length) && Number(length) > 0){
            break;
        }
    }
    
    console.log(Number(length) * 4);
}

//Exercise 4
function ex4(){ 
    console.log("Exercise 4");
    let length;
    while(true){
        length = prompt("Enter radius of a circle: ");
        if(Number(length) && Number(length) > 0){
            break;
        }
    }
    
    console.log((Number(length) * Number(length)) * 3.14);
}

//Exercise 5
function ex5(){ 
    console.log("Exercise 5");
    let length;
    let time;
    while(true){
        length = prompt("Enter distance between two points: ");
        time = prompt("Enter time in minutes: ");
        if(Number(length) && Number(length) > 0 && Number(time) && Number(time) > 0){
            break;
        }
    }
    
    console.log(Number(length) / Number(time));
}

//Exercise 6
function ex6(){ 
    console.log("Exercise 6");
    const curse = 1.2;
    let dolar;
    while(true){
        dolar = prompt("Enter dolars count: ");
        if(Number(dolar) && Number(dolar) > 0){
            break;
        }
    }
    
    console.log(Number(dolar) / curse);
}

//Exercise 7
function ex7(){ 
    console.log("Exercise 7");
    const fileSize = 840;
    let FlashDrive;
    while(true){
        FlashDrive = Number(prompt("Enter Flash drive size in gigabytes: ")) * 1024;
        if(Number(FlashDrive) && Number(FlashDrive) > 0){
            break;
        }
    }
    
    console.log(Number(FlashDrive) / fileSize);
}

//Exercise 8
function ex8(){ 
    console.log("Exercise 8");
    let money;
    let price;

    while(true){
        money = prompt("Enter amount of money in your wallet: ");
        price = prompt("Enter the price of one chocolate: ");
        if(Number(money) && Number(money) > 0 && Number(price) && Number(price) > 0){
            break;
        }
    }
    
    console.log((Number(money) / Number(price)) + "You can buy");
    console.log(Number(money) % Number(price));
}

//Exercise 9
function ex9(){ 
    console.log("Exercise 9");
    let number;

    while(true){
        number = prompt("Enter a three-digit number: ");
        if(Number(number) && number.length === 3){
            break;
        }
    }

    let reversed = "";
    for(let i = Number(number.length) - 1; i >= 0; i--){
        reversed += number[i];
    }

    console.log(reversed);
}

//Exercise 10
function ex10(){ 
    console.log("Exercise 10");
    let number;

    while(true){
        number = prompt("Enter number: ");
        if(Number(number)){
            break;
        }
    }

    console.log(Number(number) % 2 === 0 ? "even" : "odd");
}






//ex1();
//ex2();
//ex3();
//ex4();
//ex5();
