const button = document.querySelector("#btn");
let audio = new Audio('https://cdn.glitch.me/b1a99894-1eb7-4e25-905e-1af41f71eb00%2FALARMCLOCK.mp3?v=1636235397707');

button.addEventListener("click",getTimer);
input.addEventListener("keydown",function(e){
    if(e.keyCode === 13) {
       getTimer();
    }
})

function getTimer(){
    
    if(input.value < 1 || input.value > 60){
        Swal.fire({
            title: 'Oops',
            text: 'Please enter number from 1 to 60',
            imageUrl: 'https://images.unsplash.com/photo-1619380897562-725c909c68db?ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8ZXhjbGFtYXRpb24lMjBtYXJrfGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            imageWidth: 400,
            imageHeight: 200,
            imageAlt: 'Custom image',
          })
    }

    else{
        timerOn()
    }
}

function timerOn(){
    const timer = Number(document.querySelector("#input").value);
    let amountTime = timer * 60

    function calculateTime(){
        const countdown = document.querySelector("#btn");

        let minutes = Math.floor(amountTime/60);
        let seconds = amountTime%60;

        amountTime--;

        if(seconds < 10) {
            seconds = "0"+ seconds;
        }
        if(minutes < 10) {
            minutes = "0" + minutes;
        }


        countdown.textContent = `${minutes}:${seconds}`;
        if(amountTime < 0) {
            stopTimer();
        }
        if(amountTime === 0){
            audio.play();
        }
        document.querySelector("#input").value="";
    
    function stopTimer(){
        clearInterval(timerId);
    }
        }
    let timerId = setInterval(calculateTime,1000);

}

gsap.from("#par",{x:300,duration:3,opacity:0,scale:0.5})
gsap.from("#parOne",{x:-300,duration:3,opacity:0,delay:.7,scale:0.8})
gsap.from("#input",{x:500,duration:1.5,rotation:360,stagger:1,delay:1.5,opacity:0})
gsap.from("#btn",{x:-500,duration:1.5,rotation:360,stagger:1,delay:2.5,opacity:0})