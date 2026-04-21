// let head = document.getElementById("head")
// let btn = document.getElementById("btn")



// let guessNumber = Math.trunc(Math.random()*10)
 
// let UserNumber   =  Number(prompt("Enter number"))

// if(guessNumber==UserNumber){
// alert("won")
// }
// else{
//     alert("loss")
// }




let image = document.getElementById('image')
let btn_red =document.getElementById("btn-red")
let btn_blue =document.getElementById("btn-blue")


btn_red.addEventListener('click',function(){
    image.src = "https://img.freepik.com/free-psd/red-isolated-car_23-2151852902.jpg?semt=ais_incoming&w=740&q=80"
})



btn_blue.addEventListener('click',function(){
    image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWRzUHl11BLD91xclHMeCYuzXRYY-V3_XENQ&s"
})