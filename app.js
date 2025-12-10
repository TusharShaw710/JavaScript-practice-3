let btn=document.querySelector("button");
let h2=document.querySelector("h2");
let inner=document.querySelector("#inner");

let grow=0;

btn.addEventListener("click",()=>{
    btn.style.pointerEvents='none';

    let num=50+Math.floor(Math.random()*50);

    let int=setInterval(()=>{
        grow++;
        h2.innerHTML=grow+"%";
        inner.style.width=grow+"%";
    },num)

    setTimeout(()=>{
        clearInterval(int);
        btn.innerHTML="Downloaded";
        btn.style.backgroundColor="rgba(180, 177, 180, 1)";
        btn.style.color="black";
    },num*100);
});