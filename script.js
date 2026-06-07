console.log(
"Portfolio Loaded"
);
console.log(
"Portfolio Loaded"
);
/* ==========================
   SKILL ANIMATION
========================== */

window.addEventListener(
"load",
()=>{

document
.querySelectorAll(
".skill-progress"
)
.forEach(bar=>{

const width =
bar.style.width;

bar.style.width =
"0";

setTimeout(()=>{

bar.style.width =
getComputedStyle(bar)
.width;

},300);

});

});
/* ==========================
   PROJECT CARD ANIMATION
========================== */

const projectCards =
document.querySelectorAll(
".project-card"
);

projectCards.forEach(card=>{

card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"translateY(-10px)";

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"translateY(0px)";

});

});
/* ==========================
   PROJECT FILTER
========================== */

const filterBtns =
document.querySelectorAll(
".filter-btn"
);

filterBtns.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

filterBtns.forEach(b=>{

b.classList.remove(
"active"
);

});

btn.classList.add(
"active"
);

const value =
btn.dataset.filter;

document
.querySelectorAll(
".project-card"
)
.forEach(card=>{

if(

value==="all" ||

card.classList.contains(
value
)

){

card.style.display =
"block";

}else{

card.style.display =
"none";

}

});

});

});
/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const reveals =
document.querySelectorAll(
".reveal"
);

function revealOnScroll(){

reveals.forEach(item=>{

const windowHeight =
window.innerHeight;

const revealTop =
item.getBoundingClientRect()
.top;

const revealPoint =
100;

if(

revealTop <
windowHeight -
revealPoint

){

item.classList.add(
"active"
);

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();
/* ==========================
   COUNTER ANIMATION
========================== */

const counters =
document.querySelectorAll(
".counter"
);

const speed = 200;

counters.forEach(counter=>{

const updateCount = ()=>{

const target =
+counter.getAttribute(
"data-target"
);

const count =
+counter.innerText;

const increment =
target / speed;

if(count < target){

counter.innerText =
Math.ceil(
count + increment
);

setTimeout(
updateCount,
10
);

}else{

counter.innerText =
target;

}

};

updateCount();

});
/* ==========================
   TYPING ANIMATION
========================== */

const textArray = [

"Java Full Stack Developer",

"Spring Boot Developer",

"Frontend Developer",

"Backend Developer",

"Software Engineer"

];

let textIndex = 0;
let charIndex = 0;

const typingElement =
document.querySelector(
".typing"
);

function typeText(){

if(

charIndex <
textArray[textIndex].length

){

typingElement.textContent +=

textArray[textIndex]
.charAt(charIndex);

charIndex++;

setTimeout(
typeText,
100
);

}

else{

setTimeout(
eraseText,
1500
);

}

}

function eraseText(){

if(charIndex > 0){

typingElement.textContent =

textArray[textIndex]
.substring(
0,
charIndex - 1
);

charIndex--;

setTimeout(
eraseText,
50
);

}

else{

textIndex++;

if(
textIndex >=
textArray.length
){

textIndex = 0;

}

setTimeout(
typeText,
300
);

}

}

document.addEventListener(
"DOMContentLoaded",
()=>{

setTimeout(
typeText,
500
);

});
/* ==========================
   TIMELINE ANIMATION
========================== */

const timelineItems =

document.querySelectorAll(
".timeline-item"
);

window.addEventListener(
"scroll",
()=>{

timelineItems.forEach(item=>{

const pos =

item.getBoundingClientRect()
.top;

if(

pos <
window.innerHeight - 100

){

item.classList.add(
"show"
);

}

});

});
/* ==========================
   CONTACT FORM
========================== */

const form =

document.getElementById(
"contactForm"
);

form.addEventListener(
"submit",
(e)=>{

e.preventDefault();

alert(
"Message Sent Successfully!"
);

form.reset();

});
/* ==========================
   THEME TOGGLE
========================== */

const themeBtn =

document.getElementById(
"theme-toggle"
);

themeBtn.addEventListener(
"click",
()=>{

document.body
.classList.toggle(
"light-mode"
);

});

/* ==========================
   SCROLL PROGRESS BAR
========================== */

window.addEventListener(
"scroll",
()=>{

const scrollTop =

document.documentElement
.scrollTop;

const scrollHeight =

document.documentElement
.scrollHeight -
window.innerHeight;

const progress =

(scrollTop /
scrollHeight) * 100;

document
.getElementById(
"progress-bar"
)
.style.width =

progress + "%";

});

/* ==========================
   BACK TO TOP
========================== */

const topBtn =

document.getElementById(
"topBtn"
);

window.addEventListener(
"scroll",
()=>{

if(
window.scrollY > 400
){

topBtn.style.display =
"block";

}else{

topBtn.style.display =
"none";

}

});

topBtn.addEventListener(
"click",
()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
/* ==========================
   LOADER
========================== */

window.addEventListener(
"load",
()=>{

document
.getElementById(
"loader"
)
.style.display =
"none";

});

/* ==========================
   CUSTOM CURSOR
========================== */

const cursor =

document.querySelector(
".cursor"
);

document.addEventListener(
"mousemove",
(e)=>{

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

});
const menuBtn =

document.querySelector(
".menu-btn"
);

const navLinks =

document.querySelector(
".nav-links"
);

menuBtn.addEventListener(
"click",
()=>{

navLinks.classList.toggle(
"active"
);

});
particlesJS(
"particles-js",
{

particles:{

number:{
value:80
},

size:{
value:3
},

move:{
speed:2
}

}

});
AOS.init({

duration:1000,

once:true

});
emailjs.init(
"YOUR_PUBLIC_KEY"
);

document
.getElementById(
"contactForm"
)
.addEventListener(
"submit",
function(e){

e.preventDefault();

emailjs.sendForm(

"YOUR_SERVICE_ID",

"YOUR_TEMPLATE_ID",

this

)
.then(()=>{

alert(
"Message Sent!"
);

});

});
function updateClock(){

const now =
new Date();

const time =
now.toLocaleTimeString();

document
.getElementById(
"clock"
)
.innerHTML =
time;

}

setInterval(
updateClock,
1000
);

updateClock();
const cards =
document.querySelectorAll(
".project-card,.skill-card,.about-card"
);

cards.forEach(card=>{

card.addEventListener(
"mousemove",
(e)=>{

const x =
e.offsetX;

const y =
e.offsetY;

const rotateY =
(-1/5 * x + 20);

const rotateX =
(4/30 * y - 20);

card.style.transform =

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"rotateX(0) rotateY(0)";

});

});
let visits =

localStorage.getItem(
"portfolio_visits"
);

if(!visits){

visits = 1;

}else{

visits =
parseInt(visits) + 1;

}

localStorage.setItem(
"portfolio_visits",
visits
);

document
.getElementById(
"visitor-count"
)
.innerHTML =
visits;
const music =

document.getElementById(
"bgMusic"
);

const musicBtn =

document.getElementById(
"musicBtn"
);

musicBtn.addEventListener(
"click",
()=>{

if(music.paused){

music.play();

}else{

music.pause();

}

});
const modal =

document.getElementById(
"resumeModal"
);

document
.getElementById(
"resumeBtn"
)
.onclick = ()=>{

modal.style.display =
"block";

};

document
.querySelector(
".close"
)
.onclick = ()=>{

modal.style.display =
"none";

};
