const parent=document.getElementById('parent');
const counter=document.getElementById('counter');
const togg=document.getElementById('togg');
const startCountDown=document.getElementById('startCountDown');
const info=document.getElementById('info');

//------------------------counter settings---------------------------
let con=10;
function currentTime(){
    let date=new Date();
        let hr=date.getHours();
        let min=date.getMinutes();
        let sec=date.getSeconds();
        let period = hr >= 12 ? "PM" : "AM";
        let timeDiv=document.createElement('div');
        let time=`Session Expired at: ${hr} : ${min} : ${sec} ${period}`;

        timeDiv.append(time);
        parent.append(timeDiv);
}

function calculate(){
    const count=setInterval(()=>{
    counter.innerText=con;
    if(con>0){
        con--;
    }else{
        alert("Session Expired")
        clearInterval(count);
        currentTime();

    }
    },1000);
    
}
startCountDown.addEventListener('click',calculate);


//------------------------log system info settings---------------------------

info.addEventListener('click',()=>{
     let data=document.createElement('div');
       let sessionData=window.navigator.userAgent;
        data.append(sessionData);
        parent.append(data);
})


//------------------------Toggle Settings------------------------------
togg.addEventListener('click',()=>{
    parent.classList.toggle('light');
    if(parent.classList.contains('light')){
        togg.innerText = "Toggle to Dark Mode 🌛";
    } else {
        togg.innerText = "Toggle to Light Mode 🌞";
    }
})

