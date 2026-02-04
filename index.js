let previous
let current
let found1 = false
let found2 = false
let found3 = false
let found4 = false
let found5 = false
let found6 = false
let found7 = false
let found8 = false
let score = 0
let waiting = false
let comment = document.getElementById("comment")

function clicked (button){
    if (waiting){
        console.log("Please wait before clicking again.")
        return
    }
    if (current) previous = current
    current = document.getElementById(button.id)
    if (checkValid ()){
        if (current.className == "BrooklynTech" && !found1){
            current.style.backgroundImage = "url(\"Images/BrooklynTech.jpg\")"
            check ()
        }
        else if (current.className == "PC" && !found2){
            current.style.backgroundImage = "url(\"Images/PC.jpg\")"
            check ()
        }
        else if (current.className == "Cat" && !found3){
            current.style.backgroundImage = "url(\"Images/Cat.jpg\")"
            check ()
        }
        else if (current.className == "Gojo" && !found4){
            current.style.backgroundImage = "url(\"Images/Gojo.jpeg\")"
            check ()
        }
        else if (current.className == "Ball" && !found5){
            current.style.backgroundImage = "url(\"Images/Ball.jpg\")"
            check ()
        }
        else if (current.className == "Earth" && !found6){
            current.style.backgroundImage = "url(\"Images/Earth.jpg\")"
            check ()
        }
        else if (current.className == "Notebook" && !found7){
            current.style.backgroundImage = "url(\"Images/Notebook.jpg\")"
            check ()
        }
        else if (current.className == "YouTube" && !found8){
            current.style.backgroundImage = "url(\"Images/YouTube.jpg\")"
            check ()
        }
        else if (current.id != "reset"){
            console.log ("You can't click an already solved pair!")
            current = previous
            previous = null
        }
    }
    else console.log ("You can't click the same card!")
}

function check (){
    if (previous){
        if (current.className == previous.className){
            switch (current.className){
                case "BrooklynTech":
                    found1 = true
                    break
                case "PC":
                    found2 = true
                    break
                case "Cat":
                    found3 = true
                    break
                case "Gojo":
                    found4 = true
                    break
                case "Ball":
                    found5 = true
                    break
                case "Earth":
                    found6 = true
                    break
                case "Notebook":
                    found7 = true
                    break
                case "YouTube":
                    found8 = true
                    break
            }
            console.log ("Correct")
            previous = null
            current = null
        }
        else{
            console.log ("Incorrect")
            waiting = true
            setTimeout(() => {
                previous.style.backgroundImage = ""
                current.style.backgroundImage = ""
                previous = null
                current = null
                waiting = false
            }, 750);
        }
    }
    else console.log ("Click Again")
    score++
    document.getElementById("score").innerText = `Score: ${score}`
    if (found1 && found2 && found3 && found4 && found5 && found6 && found7 && found8){
        if (score == 16) comment.innerText = "Perfect Attempt!"
        else if (score <= 20) comment.innerText = "Great job!"
        else if (score <= 26) comment.innerText = "You did well"
        else if (score <= 32) comment.innerText = "That was a pretty bad attempt"
        else comment.innerText = "That was a horrible attempt"
    }
}

function checkValid (){
    if (previous === current) return false
    return true
}

function reset () {
    for (let i = 1; i <= 16; i++){
        document.getElementById(i).style.backgroundImage = ""
    }
    found1 = false
    found2 = false
    found3 = false
    found4 = false
    found5 = false
    found6 = false
    found7 = false
    found8 = false
    score = 0
    document.getElementById("score").innerText = `Score: ${score}`
    waiting = false
    comment.innerText = ""
}