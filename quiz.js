const quiz = [
    {
        question: "1. HTML ka full form kya hai?",
        options: {
            A: " Hyper Text Markup Language",
            B: "High Text Machine Language",
            C: "Hyper Tool Multi Language",
            D: "None",
            E:"A"
        }
    },
    {
        question: "2. CSS kis liye use hota hai?",
        options: {
            A: "Structure",
            B: "Styling",
            C: "Database",
            D: "Server",
            E:"B"
        }
    },
    {
        question: "3. JavaScript ka use kya hai?",
        options: {
            A: "Design",
            B: "Structure",
            C: "Interactivity",
            D: "Hosting",
            E:"C"
        }
    }
];

let current = 0;
let count=0
function startQuiz() {
    showQuestion();
}

function showQuestion() {
    let container = document.getElementById("container");
    container.innerHTML = `
        <h1>Quiz Competition</h1>
        <div class="question-box">${quiz[current].question}</div>
        <label class="option">
            <input type="radio" name="opt" value="A" >
            ${quiz[current].options.A}
        </label>
        <label class="option">
            <input type="radio" name="opt" value="B">
            ${quiz[current].options.B}
        </label>
        <label class="option">
            <input type="radio" name="opt" value="C"> 
            ${quiz[current].options.C}
        </label>
        <label class="option">
            <input type="radio" name="opt" value="D" > 
            ${quiz[current].options.D}
        </label>
        <button class="btn" onclick="nextQuestion()">Next</button>
    `;
}

function nextQuestion() {
    let selected=document.querySelector("input[type]:checked")
    if(!selected){
        alert("please select option")
        return
    }
    if(selected.value===quiz[current].options.E){
        count++
    }
    current++;
    if (current < quiz.length) {
        showQuestion();
    } else {
        document.getElementById("container").innerHTML =`
         <h2 style='color:skyblue;'>Quiz Finished!</h2>
           <p>Your Score:${count} out of ${quiz.length}</p>
          `     
    }
}





