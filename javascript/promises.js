function fun1(){
    const res =new Promise((resolve, reject) => {
        var x=10;
        if(x==10){
            resolve();
        }
        else{
            reject();
        }
    })
    console.log(res);
}
function fun2(){
    const res= new Promise((resolve, reject) => {
        var x=18;
        if(x>18){
            resolve();
        }
        else{
            reject();
        }
    })
    console.log(res);
}