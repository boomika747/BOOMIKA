var time=600;
setInterval(function(){
    time=time-1;
    console.log(parseInt(time/60),time%60,time%100);
    document.getElementsByClassName("min")[0].innerText=parseInt(time/60);
    document.getElementsByClassName("sec")[0].innerText=parseInt(time%60);
    document.getElementsByClassName("mill")[0].innerText=parseInt(time%100);
},1000)
