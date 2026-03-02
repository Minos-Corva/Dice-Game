var first_score = Math.floor((Math.random()*6)+1);
var second_score = Math.floor((Math.random()*6)+1);

var array = ["./images/dice1.png","./images/dice2.png","./images/dice3.png","./images/dice3.png","./images/dice4.png","./images/dice5.png","./images/dice6.png"];

document.getElementById("First").setAttribute("src",array[first_score-1]);
document.getElementById("Second").setAttribute("src",array[second_score-1]);


if(first_score > second_score){
    console.log("Player 1 wins");
    document.querySelector("h1").innerHTML="Player One Wins";
}else if(first_score==second_score){
    document.querySelector("h1").innerHTML="It`s a Tie";
}else{
    console.log("Player 2 wins");
    document.querySelector("h1").innerHTML="Player Two Wins";
}

