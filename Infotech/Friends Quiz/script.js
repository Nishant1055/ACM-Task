let startbtn= document.getElementById("sbtn")
let startpage=document.querySelector(".start")
let quizpage=document.querySelector(".quiz")

startbtn.addEventListener("click",()=>{
    console.log("Quiz Started")
    startpage.style.display="none"
    quizpage.style.display="block"
    showquestion()

})

let questions=[
    {
        question:"How many times Ross married in friends ?",
        option :[1,2,3,4],
        answer:3
    },
    {
        question:"What is Chandler's job ?",
        option :["Chef","Transporter","Teacher","Doctor"],
        answer:"Transporter"
    },
    {
        question:"Who is Ross's sister ?",
        option :["Rachel","Monica","Phoebe","Joey"],
        answer:"Monica"
    },
    {
        question:"What kind of pet does Ross own ?",
        option :["Cat","Dog","Lion","Monkey"],
        answer:"Monkey"
    },
    {
        question:"What is their hangout spot name ?",
        option :["Starbucks","Third Wave Coffee","Central Perk","McDonals"],
        answer:"Central Perk"
    },
    {
        question:"What is the name of Phoebe's twin sister?",
        option :["Ursula","Susan","Emily","Carol"],
        answer:"Ursula"
    }
]
let score=0
let questionElement=document.querySelector("#question")
console.log(questionElement)
let cquestion=0
let optionElement = document.querySelector("#opt")
let selectedans;


function showquestion()
{
    let q=questions[cquestion]
    questionElement.innerHTML=q.question

    optionElement.innerHTML = ""; //this will reset the options
    q.option.forEach(option => {
       
        let button=document.createElement("div")
        button.innerHTML=option
        button.classList.add("option")
        optionElement.appendChild(button) 
        
        button.addEventListener("click",()=>{
        document.querySelectorAll(".option").forEach(btn=>{
            btn.classList.remove("select")
        })
        selectedans=option
        button.classList.add("select")
        })    
    })
    
}


let nextBtn = document.querySelector("#next")
nextBtn.addEventListener("click",()=>{

    if (selectedans === undefined) 
    {
    alert("Please select an option first!");
    return;
    }

    let q = questions[cquestion];
    if (selectedans == q.answer) 
    {
        score++;
    }
    cquestion++;
    if (cquestion===questions.length) 
    {
        quizpage.style.display = "none";
        resultPage.style.display = "block";
        scoreElement.innerHTML = `Your Score: ${score}/${questions.length}`;
    }
    else 
    {
        selectedans = undefined;
        showquestion();
    }

})

let resultPage=document.querySelector(".result")
let scoreElement=document.querySelector("#score")
let restartButton=document.querySelector("#restart")
restartButton.addEventListener("click", () => {

    cquestion = 0
    score = 0
    selectedans = undefined
    quizpage.style.display = "none"
    resultPage.style.display = "none"
    startpage.style.display= "flex"

    showquestion()

})
