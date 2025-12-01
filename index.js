var player1 = prompt("Please enter player1's name")
document.querySelector("#p1").innerHTML = player1
var player2 = prompt("Please enter player2's name")
document.querySelector("#p2").innerHTML = player2

function rollDice() {
    var randomNumber1 = Math.floor(Math.random()*6) + 1
    var image1Location = "./images/dice" + randomNumber1 + ".png"
    document.querySelector(".img1").setAttribute("src", image1Location)

    var randomNumber2 = Math.floor(Math.random()*6) + 1
    var image2Location = "./images/dice" + randomNumber2 + ".png"
    document.querySelector(".img2").setAttribute("src", image2Location)

    if(randomNumber1 > randomNumber2){
        document.querySelector("h1").innerHTML = document.querySelector("#p1").innerHTML + " Wins!"
    }else if(randomNumber1 < randomNumber2){
        document.querySelector("h1").innerHTML = document.querySelector("#p2").innerHTML + " Wins!"
    }else{
        document.querySelector("h1").innerHTML = "Draw!"
    }
}

