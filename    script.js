/* ELEMENTOS */

const video = document.querySelector(".video-bg");
const gradient = document.querySelector(".gradient");
const text = document.querySelector(".texto");

/* -------------------- */
/* CURSOR VIDEO MOTION  */
/* -------------------- */

document.addEventListener("mousemove",(e)=>{

let x=(e.clientX-window.innerWidth/2)*0.25;
let y=(e.clientY-window.innerHeight/2)*0.25;

video.style.transform=`translate(${x}px,${y}px) scale(1.05)`;

});


/* -------------------- */
/* GRADIENT CURSOR      */
/* -------------------- */

document.addEventListener("mousemove",(e)=>{

let gx=(e.clientX/window.innerWidth)*100;
let gy=(e.clientY/window.innerHeight)*100;

gradient.style.background=
`radial-gradient(
circle at ${gx}% ${gy}%,
#0013ff 0%,
#000 60%
)`;

});


/* -------------------- */
/* IMAGENS A CAIR       */
/* -------------------- */

document.addEventListener("click",function(){

let img=document.createElement("img");

img.src="Untitled-2.png";
img.className="spawn-img";

img.style.left=Math.random()*90+"%";

/* tamanho aleatório */

let scale=0.7+Math.random()*0.6;
img.style.transform=`translateX(-50%) scale(${scale})`;

/* velocidade */

img.style.animationDuration=(1.2+Math.random())+"s";

document.body.appendChild(img);

});


/* -------------------- */
/* LETRAS A CAIR        */
/* -------------------- */

/* separar letras */

const letters=text.innerText.split("");

text.innerHTML="";

letters.forEach(letter=>{

let span=document.createElement("span");

span.textContent=letter;

text.appendChild(span);

});


/* clique no texto */

text.addEventListener("click",()=>{

const spans=document.querySelectorAll(".texto span");

spans.forEach((span,i)=>{

setTimeout(()=>{

span.classList.add("letter-fall");

},i*30);

});

});