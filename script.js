const loadingScreen=document.getElementById("loading-screen");
const birthdayCard=document.getElementById("card");
const progressFill = document.getElementById("progress-fill");

let loadingTimeout;
let progressInterval;
function startLoading() {
  clearTimeout(loadingTimeout);
  clearInterval(progressInterval);

  let count = 0;

  progressFill.style.width = "0%";
  loadingScreen.style.display = "flex";
  birthdayCard.style.display = "none";

  progressInterval = setInterval(() => {
    count += 10;
    progressFill.style.width = count + "%";

    if (count === 100) {
      clearInterval(progressInterval);
    }
  }, 500);

  loadingTimeout = setTimeout(() => {
    loadingScreen.style.display = "none";
    birthdayCard.style.display = "flex";
  }, 6000);
}

startLoading();
//Investigation screen1
let investigationScreen1=document.getElementById("investigation-screen1");
let button=document.getElementById("btn");
button.addEventListener("click",function(){
  birthdayCard.style.display="none";
  investigationScreen1.style.display="flex";
})

let answerFeedback1=document.getElementById("answer-feedback1");
let answerButtons=document.querySelectorAll(".answer-button")
let arr=["CONFESSION RECORDED! Bro didn't even need an investigation.  😂","NICE TRY! Blaming your sister won't save you,Tharun 😏" ,"SUSPECT DENIAL DETECTED! The evidence says otherwise. 🚨 "] ;
let nextButton=document.getElementById("nxt");
answerButtons.forEach((button,index)=>{
  button.addEventListener("click",()=>{
    answerFeedback1.textContent=arr[index];
    nextButton.style.display = "block";
  })
})
//Investigation screen2
let investigationScreen2 =
  document.getElementById("investigation-screen2");
let answerFeedback2=document.getElementById("answer-feedback2");
let answerButtons2=document.querySelectorAll(".answer-button2");
let arr2=["CONFESSION RECORDED! Finally,some honesty from vijayawada. 😂","OBJECTION! Your sister is in piler,but somehow you're still blaming her! 😏","PARTNERS IN CRIME! Distance can't stop this family chaos. 😂","LIE DETECTED! Mom might supports you,but the evidence says otherwise.  🚨"];
let next1=document.getElementById("nxt1");
nextButton.addEventListener("click",()=>{
  investigationScreen1.style.display="none"
  investigationScreen2.style.display="flex";
})
answerButtons2.forEach((button,index)=>{
  button.addEventListener("click",()=>{
    answerFeedback2.textContent=arr2[index];
    next1.style.display="block";
  })
})
//Investigation screen3
let investigationScreen3=document.getElementById("investigation-screen3");
let answerFeedback3=document.getElementById("answer-feedback3");
let answerButtons3=document.querySelectorAll(".answer-button3");
let arr3=["ANGEL MODE ACTIVATED! 😇,Dad entered and suddenly I've never done anything wrong in my life. 😂","INNOCENT BROTHER TOO LATE! 😭 You were minding your business,and somehow you're a suspect too.","MOM'S DEFENCE DEPARTMENT ACTIVATED! 🤝 Tharun has legal support.Sister you're on your own! 😂.","THE MASTERPLAN WORKED! 😈 Dad heard my side,and somehow I'm still the innocent one.Case closed! 😂"];
let next2=document.getElementById("nxt2");
next1.addEventListener("click",()=>{
  investigationScreen2.style.display="none";
  investigationScreen3.style.display="flex";
})
answerButtons3.forEach((button,index)=>{
  button.addEventListener("click",()=>{
    answerFeedback3.textContent=arr3[index];
    next2.style.display="block";
  })
})
let systemReport=document.getElementById("system-report");
next2.addEventListener("click",()=>{
  investigationScreen3.style.display="none";
  systemReport.style.display="block";
});
//Phase2
let nextPhaseButton=document.getElementById("phase-button");
let investigationTerminated=document.getElementById("investigation-terminated");
nextPhaseButton.addEventListener("click",()=>{
  systemReport.style.display="none";
  investigationTerminated.style.display="flex";
});
const birthdayRevealButton=document.getElementById("birthday-reveal-button");
let birthdayRevealScreen=document.getElementById("birthday-reveal");
birthdayRevealButton.addEventListener("click",()=>{
  investigationTerminated.style.display="none";
  birthdayRevealScreen.style.display="flex";
});
let birthdayMessage=document.getElementById("message");
let birthdayMessageBtn=document.getElementById("final-message");
birthdayMessageBtn.addEventListener("click",()=>{
  birthdayRevealScreen.style.display="none";
  birthdayMessage.style.display="flex";
});
let signOffBtn=document.getElementById("sign-off-btn");
let signOffScreen=document.getElementById("sign-off-screen");
signOffBtn.addEventListener("click",()=>{
  birthdayMessage.style.display="none";
  signOffScreen.style.display="flex";
})
let replayButton=document.getElementById("replay-button");
replayButton.addEventListener("click",()=>{
  signOffScreen.style.display="none";
  startLoading();
});
