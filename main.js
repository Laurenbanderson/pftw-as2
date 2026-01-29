let questions = [
    {
    question: "How many teams are in the NFL?",
    answer: "32",
    },
    {
        question: "What state is Green Bay located in?",
        answer: "Wisconsin",
    },
    {
        question: "What is Wisconsin known for?",
        answer: "Cheese",
    },
    {
        question: "What stadium do the Green Bay Packers play in?",
        answer: "Lambeau Field",
    },
]

console.log (questions);

let randomIndex = Math.floor(Math.random() * questions.length);
let questionPicked = questions[randomIndex];
let questionAnswer = prompt(questionPicked.question); 

window.alert ("You answered " + 
    questionAnswer + 
    ". The correct answer is " + 
    questionPicked.answer +
    "."); 