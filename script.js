let times= document.getElementById("times");
let btn= document.getElementById("btn");
let timer= document.getElementById("timer");
let count;
let interval;

btn.addEventListener("click",(event)=>{
    count= parseInt(times.value);
    clearInterval(interval);
    interval= setInterval(cal,1000)
});
function cal(){
    if(count<=0){
        clearInterval(interval);
        timer.innerHTML= "Time's Up!";
    }
    else{
        count--;
        timer.innerHTML= `${count}`;
    }
}