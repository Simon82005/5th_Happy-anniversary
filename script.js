/*==========================================
 Simon ❤️ Nabina
 Happy 6th Anniversary
==========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loadingScreen").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loadingScreen").style.display = "none";

        },1000);

    },2500);

});

const heartButton = document.getElementById("heartButton");
const music = document.getElementById("bgMusic");
const proposal = document.getElementById("proposalScene");
const boy = document.getElementById("boy");
const speech = document.getElementById("speech");
const wish = document.getElementById("wishSection");

let started = false;

heartButton.addEventListener("click", startStory);

function startStory(){

    if(started) return;

    started = true;

    music.play().catch(()=>{});

    document.getElementById("intro").scrollIntoView({

        behavior:"smooth"

    });

    setTimeout(showProposal,800);

}

function showProposal(){

    proposal.scrollIntoView({

        behavior:"smooth"

    });

    setTimeout(walkBoy,1200);

}

function walkBoy(){

    boy.style.left="42%";

    setTimeout(kneelDown,6500);

}

function kneelDown(){

    boy.style.transform = "scale(1.05)";

    boy.style.transition = "1s";

    speech.style.display="block";

    speech.style.animation="fadeIn 2s";

    createRomanticHearts();

    setTimeout(showLetter,7000);

}

setTimeout(() => {

    document.getElementById("wishSection").scrollIntoView({

        behavior:"smooth"

    });

},6000);

setTimeout(() => {

    document.getElementById("gallery").scrollIntoView({

        behavior:"smooth"

    });

},22000);

setTimeout(() => {

    document.getElementById("counter").scrollIntoView({

        behavior:"smooth"

    });

},32000);

setTimeout(() => {

    document.getElementById("ending").scrollIntoView({

        behavior:"smooth"

    });

},40000);

function createRomanticHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=Math.random()*window.innerWidth+"px";

        heart.style.bottom="-50px";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        heart.style.zIndex="999";

        heart.style.transition="all 8s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.style.transform="translateY(-120vh)";

            heart.style.opacity="0";

        },50);

        setTimeout(()=>{

            heart.remove();

        },8500);

    },350);

}

