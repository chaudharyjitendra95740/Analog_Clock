let hour = document.getElementById("hour");
let mint = document.getElementById("mint");
let sec = document.getElementById("sec");


function displylayTime() {
   let date = new Date();
   // acsees by hour,minit and second

   let hh = date.getHours();
   let mm = date.getMinutes();
   let ss = date.getSeconds();

   let hourRotation = 30*hh + mm/2;
   let mintRotation = 6*mm ;
   let secRotation = 6*ss;

   hour.style.transform = `rotate(${hourRotation}deg)`;
   mint.style.transform = `rotate(${mintRotation}deg)`;
   sec.style.transform = `rotate(${secRotation}deg)`;
}

setInterval(displylayTime,1000);