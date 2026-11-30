// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively. // TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24

// calculate 0-> parameter //
// check if its a number //

function sum (p){

    if(typeof p !== "number" || parameter % 1 !== 0) {
}

        console.log("The value passed is not a number");
        return;{
            let total = 0;
            for(let i=0; i<= parameter; i++ ){
                total = total + i ;{
                    console.log(total)
                }
            }

        }
    }
        
    // factorial //
    function factorial(number){
        let result = 1;
        for ( let i = number ; i >= 1 ; i--){
            result = result * 1;
        }
        console.log(result);
    }

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
function funkyMath(){
    if (arguments.length === 2){
        console.log(arguments[1]-arguments[0]);
    
    }else if ( arguments.length === 3){
        console.log(arguments[0]+arguments[1]+arguments[2]);
    }else if (arguments.length === 4){
        console.log((arguments[0] + arguments[1])/(arguments[2]+arguments[3]));
    }
}



let myArray = [1,2,33,45,6,44];
let evensOnly = [];
for (let i =0 ; i<myArray.length; i++){
    if(myArray[i] % 2 === 0){
        evensOnly.push(myArray[i]);
    }
}

evensOnly.sort((a,b) => a-b);
console.log(evensOnly);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me ={
    firstName :'Bilqees',
    lastName:'Moos',
    age :25,
    favouriteColor: 'pink',
    dreamCar:'g63 g-wagon',

};
console.log(me);

me["favourite food"] = "pasta";
console.log(me);

delete me.age;

console.log(me);
