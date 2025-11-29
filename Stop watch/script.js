let Display=document.querySelector("#display");
let Startbt=document.querySelector("#start");
let Stopbt=document.querySelector("#stop");
let resetbt=document.querySelector("#reset");

let msec= 0;
let secs =0;
let mins = 0;
let timerid = null;

Startbt.addEventListener('click', function(){
    if(timerid !=null)
    {
        clearInterval(timerid);
    }
    timerid=setInterval(startTimer,10);
})

Stopbt.addEventListener('click', function(){
  clearInterval(timerid)
})

resetbt.addEventListener('click', function(){
  clearInterval(timerid);
  Display.innerHTML =`00:00:00`;
  mins = msec =secs =0;   
})

function startTimer(){
    msec++;
    if(msec ==100){
        msec =0;
        secs++;
        if(secs == 60){
            secs= 0;
            mins++;
        }
    }
  let msecst=msec <10 ? `0 ${msec}`:msec ;
  let secst = secs<10 ?  `0 ${secs}` : secs; 
  let minsst = mins<10 ?  `0 ${mins}` : mins; 
         

Display.innerHTML= `${minsst}:${secst}:${msecst}`

}
