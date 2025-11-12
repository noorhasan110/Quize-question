/*function loadUsers() {  
   fetch('http://api.openweathermap.org/geo/1.0/direct?q=London&limit=5&appid={API key}')    
    .then(response => {      
      return response.json();    
    })    
    .then(data => {      
     console.log("API Data:", d9466d45298d7a860b00419850ff8c4b);
    })         
    .catch(error => {      
    console.error("Error fetching users:", error);    });}*/

 
const questions = [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language",
                      "High Tech Multi Language", 
                      "Home Tool Markup Language"],
            correctAnswer: 0
        },
        {
            question: 
                      "youm e iqbal dat?",
            options: ["7 november", 
                     "9 november", 
                     "10 november"],
            correctAnswer: 1
        }
        // Add more questions
    ];    

let currentQuestionIndex = 0;
let score = 0;

const questionelement = document.getElementById("question");    
const answerselement = document.getElementById("options-container");    
const nextButton = document.getElementById("next-button");
const resultElement = document.getElementById(Button);    

function displayQuestion() {
    const q = questions[currentQuestionIndex];
    questionElement.textContent = q.question;
    optionsContainer.innerHTML = ""; // Clear previous options

    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.id = `option${index}`;

        const label = document.createElement("label");
        label.htmlFor = `option${index}`;
        label.textContent = option;

        div.appendChild(radio);
        div.appendChild(label);
        optionsContainer.appendChild(div);
    });
}

function checkAnswer() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    if (selectedOption) {
        if (parseInt(selectedOption.value) === questions[currentQuestionIndex].correctAnswer) {
            score++;
        }
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            // End of quiz
            questionElement.textContent = "Quiz Completed!";
            optionsContainer.innerHTML = "";
            nextButton.style.display = "none";
            resultElement.textContent = `Your score: ${score} out of ${questions.length}`;
        }
    } else {
        alert("Please select an answer!");
    }
}

nextButton.addEventListener("click", checkAnswer);

// Initialize the quiz
displayQuestion(); 

/*let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const resultElement = document.getElementById("result");

function displayQuestion() {
    const q = questions[currentQuestionIndex];
    questionElement.textContent = q.question;
    optionsContainer.innerHTML = ""; // Clear previous options

    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.id = `option${index}`;

        const label = document.createElement("label");
        label.htmlFor = `option${index}`;
        label.textContent = option;

        div.appendChild(radio);
        div.appendChild(label);
        optionsContainer.appendChild(div);
    });
}

function checkAnswer() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    if (selectedOption) {
        if (parseInt(selectedOption.value) === questions[currentQuestionIndex].correctAnswer) {
            score++;
        }
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            // End of quiz
            questionElement.textContent = "Quiz Completed!";
            optionsContainer.innerHTML = "";
            nextButton.style.display = "none";
            resultElement.textContent = `Your score: ${score} out of ${questions.length}`;
        }
    } else {
        alert("Please select an answer!");
    }
}

nextButton.addEventListener("click", checkAnswer);

// Initialize the quiz
displayQuestion(); */