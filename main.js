var audio = new Audio("MainMenuTheme2.mp3")
var TextNumber = 0
var text = ""

function play(){
 audio.loop = true
 audio.play()
}

function GoToTutorial(){
    window.location = "Tutorial.html"
}

function pet(){
setTimeout(function() {
     document.getElementById("tutimage").src = "IshmaelPetSprite.png"
}, 1000);

setTimeout(function() {
     document.getElementById("tutimage").src = "IshmaelHighSanitySprite.png"
}, 1000);

}

function ChangeText(){
    TextNumber++
    
    if(TextNumber == 1){
     document.getElementById("CenterText").innerHTML = "uh hi... Hello there, idrk how to greet you so I'll just get started on the tutorial. So! The proud owner of the next lil ishmael! Before we start on the turotial, lemme explain the layout rq, so simply the left side is for images and diagrams, the center will be the information you GOTTA know, and on the right is the next page button. alr now click the next page button"
     document.getElementById("tutimage").src = "IshmaelHighSanitySprite.png"
    }

    if(TextNumber == 2){
        document.getElementById("CenterText").innerHTML =  "First comes, sanity, ishmael has sanity, it maxes at 40 and she perishes at 0, when ishmael is below 20 sanity her appearance will change indicating she's about to D I E, so always keep her sanity high! To increase ishmael's sanity you can feed her, and depending on food you'll gain more sanity, you can pet her, or buy items for her to play around with to increase sanity, the image that is being currently shown is what ishmael would look if she was low on sanity, and the image before was her high sanity art"
        document.getElementById("tutimage").src = "IshmaelLowSanitySprite.png"
    }

    if(TextNumber == 3){
        document.getElementById("CenterText").innerHTML =  "Next, D e s i r e s, Ishmael every 5 - 15 minutes d e s i r e s something, a food or item she'll want it, upon completion sanity is increased by 5 and a 'IshCoin' is given but has to be completed with in 1 minute"
        document.getElementById("tutimage").src = "Desire.png"
    }

    if(TextNumber == 4){
        document.getElementById("CenterText").innerHTML =  "Third, IshRency basically Ishmael Currency, gained thru completing ishmael's d e s i r e, which allows you to buy items for your lil ishmael, each having it's own perk"
        document.getElementById("tutimage").src = "IshCoin.png"
    }

    if(TextNumber == 5){
        document.getElementById("CenterText").innerHTML =  "Finally, you are perfectly ready to take care of your lil ishmael, have fun, and take G O O D and I mean E X Q U I S I T E care of her"
        document.getElementById("tutimage").src = "IshmaelHighSanitySprite.png"
    }

    if(TextNumber >= 6){
     TextNumber = 1
    }
}

