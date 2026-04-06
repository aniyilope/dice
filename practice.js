// dating predictions

prompt("What is your name");
prompt("What is your name");

var loveScore = Math.random();
loveScore = loveScore * 100
loveScore = Math.floor(loveScore) + 1 ;

if(loveScore > 70){
    alert( "Your Love Score is " + loveScore + "% " + " You love eachother like kanye loves kanye");
}if(loveScore >30 && loveScore <= 70){
    alert( "Your Love Score is " + loveScore + "% " + "you need a lot of prayers") ;
}if(loveScore <= 30){
    alert( "Your Love Score is " + loveScore + "% " + " Hello get down!")
}


console.log(loveScore);


// Leap
function isLeap(year) {
    if (year % 4 === 0) {
        if (year % 100 === 0) {
            if (year % 400 === 0 ) {
            } else {
               return "Leap Year" ;
            }
        } else {
            return "Not Leap Year";
        }
    }else{
        return "Leap year";
    }
}

// array for party
var guestList = ["Angela","jack","pat","james","lara","jason"];

var guestName = prompt("What is your name");

if (guestList.includes(guestName)){
    alert("Welcome");
}else{
    alert("Go home!");
}

// FizzBuzz
var output = [];
var count = 1;

function fizzBuzz() {

if (count % 3 === 0 && count % 5 === 0) {
    output.push{"FizzBuzz"};
}
else if (count % 3 === 0){
    output.push("Fizz");
}
else if (count % 5 === 0){
    output.push{"Buzz"};
}
else{
    output.push(count);
}
count++;

console.log(output);
};

// who is paying

var names = ["Angela","jack","pat","james","lara","jason"];

function whoispaying(names) {

    var numberOfPeople = names.length;
    var randomPersonPosition = Math.floor(Math.random() * numberOfPeople);
    var randomPerson = names[randomPersonPosition];

    return randomPerson + " is going to pay for lunch today!"

}
console.log(whoispaying(names));


// while loop mine
var count = 100;
function beer(){
    while (count >=1) {
        console.log(count + " bottles of beer on the wall" + count + " bottles of beer, Take 1  down, " + minus + " bottles of beer"  );

     count--;
     var minus = count - 1;
    }
     console.log("no more bottle of beer")


}

// not mine
var numberOfBottles = 99
while (numberOfBottles >= 0) {
    var bottleWord = "bottle";
    if (numberOfBottles === 1) {
        bottleWord = "bottles";
    }
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall");
    console.log(numberOfBottles + " " + bottleWord + " of beer,");
    console.log("Take one down, pass it around,");
	numberOfBottles--;
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall.");
}
// fobanacii
function fibonacci(n) {


    var output = []
    if(n === 1) {
        output = [0];
    }
    else if(n === 2) {
        output = [0,1];
    }
    else{
        output = [0,1];

        for (var i = 2; i < n; i++) {
       output.push(output[output.length - 2] +
        output[output.length - 1]);
    }

}
    return output;
}

output = fibonacci(5)
console.log(output)


//Diice
var randomNumber1 = Math.floor(Math.random() * 6) + 1;//1-6

var randomDiceImage = "dice" + randomNumber1 + ".png";//dice1 -dice6

var randomImageSource = "images/" + randomDiceImage;

var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src", randomImageSource);


var randomNumber2 = Math.floor(Math.random() * 6) + 1;

var randomImageSource2 = "images/dice" + randomNumber2 + ".png";

document.querySelectorAll("img")[1].setAttribute("src", randomImageSource2);

//if player1 wins
if(randomNumber1 > randomNumber2){
  document.querySelector("h1").innerHTML = "🚩Player 1 Wins!";
}
else if(randomNumber2 > randomNumber1){
  document.querySelector("h1").innerHTML = "🚩Player 2 Wins!";
}
else{
  document.querySelector("h1").innerHTML = "Draw!";
}




// jQuery




$(document).ready(function(){
});

$("h1").addClass("big-title");

$("button").text("Dont click me");

$("img").attr("src");
$("h1").click(function(){
  $("h1").css("color","purple");
});
$("button").click(function(){
  $("h1").css("color","purple");
});

$(document).keypress(function(event) {
  $("h1").text(event.key);
});

$("h1").on("mouseover", function() {
   $("h1").css("color","")
})



$("button").on("click", function(){
  $("h1").hide();
});
$("button").on("click", function(){
  // $("h1").toogle();
});

$("button").on("click", function(){
  $("h1").fadeToggle();
});

$("button").on("click", function(){
  $("h1").slideToggle();
});
$("button").on("click", function(){
  $("h1").animate({opacity: 0.5});
});
