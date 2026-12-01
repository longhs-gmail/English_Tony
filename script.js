const words = [

{
word:"CAT",
image:"https://cdn-icons-png.flaticon.com/512/616/616408.png"
},

{
word:"DOG",
image:"https://cdn-icons-png.flaticon.com/512/616/408.png"
},

{
word:"APPLE",
image:"https://cdn-icons-png.flaticon.com/512/415/415733.png"
},

{
word:"BALL",
image:"https://cdn-icons-png.flaticon.com/512/808/808439.png"
}

];

let current = 0;

function showWord(){

document.getElementById('word').innerText =
words[current].word;

document.getElementById('image').src =
words[current].image;
}

function speakWord(){

const text = words[current].word;

const speech = new SpeechSynthesisUtterance(text);

speech.lang = "en-US";

window.speechSynthesis.speak(speech);
}

function nextWord(){

current++;

if(current >= words.length){
current = 0;
}

showWord();
}

showWord();

function createQuiz(){

const random =
Math.floor(Math.random()*words.length);

const correct = words[random];

document.getElementById('quizImage').src =
correct.image;

const options =
document.getElementById('options');

options.innerHTML = "";

let choices =
[correct.word];

while(choices.length < 3){

let item =
words[
Math.floor(Math.random()*words.length)
].word;

if(!choices.includes(item)){
choices.push(item);
}
}

choices.sort(()=>Math.random()-0.5);

choices.forEach(choice=>{

let btn =
document.createElement('button');

btn.className="option";

btn.innerText=choice;

btn.onclick=()=>{

if(choice===correct.word){

document.getElementById("result")
.innerHTML="✅ Excellent!";

}else{

document.getElementById("result")
.innerHTML="❌ Try Again!";
}

setTimeout(createQuiz,1000);
};

options.appendChild(btn);

});
}

createQuiz();
