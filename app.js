let gameseq=[];
let userseq=[];
let btns=["red","blue","yellow","green"];

let start=false;
let level=0;
let h2=document.querySelector("h2");
let highest_score=0;
document.addEventListener("keypress", function(){
    if(!start){
        start=true;
        levelup();
        
    }
})

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },500);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;

    //random button choose
    let ind=Math.floor(Math.random()*4);
    let randomcolor=btns[ind];
    let randombtn=document.querySelector(`.${randomcolor}`);
    gameseq.push(randomcolor);
    console.log(gameseq);
    console.log(ind);
    console.log(randomcolor);
    btnflash(randombtn);
    if(highest_score==0){
    let para=document.createElement("p");
    para.innerHTML=`<strong>highest score=${sethighest()}</strong>`;
    let div=document.querySelector("div");
    div.insertAdjacentElement("afterend",para);
    }
    else{
        let para=document.querySelector("p");
        para.innerHTML=`<strong>highest score=${sethighest()}</strong>`;
    }
}

function checkans(idx){
    // console.log("curr level : ", level);
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup(),1000);
        }
    }else{
        h2.innerHTML=`Game Over! at level <strong>${level}</strong> & press any key to play again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="rgb(249, 217, 246)";
        },250);
        reset();
    }
}

function btnpress(){
    let btn=this;
    userflash(btn);

    let usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    checkans(userseq.length-1);
}


let allbtn=document.querySelectorAll(".btn");
for(butn of allbtn){
butn.addEventListener("click",btnpress);
}

function reset(){
    start=false;
    gameseq=[];
    userseq=[];
    level=0;
}

function sethighest(){
    if(level>highest_score){
        highest_score=level;
    }
    return highest_score;
}