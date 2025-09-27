// if divisible by both 3 AND 5, print "FizzBuzz"
// if divisible by 3, print "Fizz"
// if divisible by 5, print "Buzz"
// else print the number   

for(let i = 0 ; i <=200 ; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log(i + " is FizzBuzz");
    }else if(i % 3 === 0){
        console.log(i + " is Fizz");
    }else if(i % 5 === 0){
        console.log(i + " is Buzz");
    }else{
        console.log(i + "");
    }
}