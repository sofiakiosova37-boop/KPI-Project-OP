const question = [
  {
    question: "Яка з туманостей є планетарною ? ",
    answers: [
      {text: "Туманність Ірис", correct: false},
      {text: "Крабоподібна Туманність", correct: false},
      {text: "Туманність Котяче Око", correct: true},
      {text: "Туманність Оріона", correct: false},
    ]
  },
  {
    question: "Яка з туманостей є світлою емісійною ? ",
    answers: [
      {text: "Туманність Ірис", correct: false},
      {text: "Крабоподібна Туманність", correct: false},
      {text: "Туманність котяче око", correct: false},
      {text: "Туманність Оріона", correct: true},
    ]
  },
  {
    question: "Яка з туманостей є волокнистою ? ",
    answers: [
      {text: "Туманність Ірис", correct: false},
      {text: "Крабоподібна Туманність", correct: true},
      {text: "Туманність котяче око", correct: false},
      {text: "Туманність Оріона", correct: false},
    ]
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz (){
  currentQuestionIndex=0;
  score=0;
  nextButton.innerHTML="Наступне";
  showQuestion();
}


function showQuestion(){
  resetState();
  let currentQuestion = question[currentQuestionIndex];
  let questionNo = currentQuestionIndex +1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if(answer.correct){
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}


function resetState(){
  nextButton.style.display = "none";
  while(answerButton.firstChild){
    answerButton.removeChild(answerButton.firstChild);
  }
}


function selectAnswer(e){
  const selectBtn = e.target;
  const isCorrect = selectBtn.dataset.correct === "true";
  if(isCorrect){
    selectBtn.classList.add("correct");
    score++;
  }
  else{
    selectBtn.classList.add("incorrect");
  }
  nextButton.style.display = "block";
}

function SetName(){
  const MyName = ("Будь ласка введіть своє ім'я:");
}


function showScore(){
  resetState();
  questionElement.innerHTML = `Ваш результат ${score} з ${question.length} можливих!`;
  
//
const img = document.createElement("img");
img.classList.add("result-image");
  if (score === question.length) {
    img.src = "../Images/cat.jpg";
    img.alt = "Чудовий результат!";
  } else if (score > 1) {
    img.src = "../Images/fox.jpg";
    img.alt = "Добрий результат!";
  } else {
    img.src = "../Images/sh.jpg";
    img.alt = "Спробуй ще!";
  }

  questionElement.appendChild(img);
//
  nextButton.innerHTML = "Грати знову"
  nextButton.style.display = "block";
}

function handleNextButton(){
  currentQuestionIndex++;
  if(currentQuestionIndex < question.length){
    showQuestion();
  }
  else{
    showScore();
  }
}

nextButton.addEventListener("click", ()=>{
  if(currentQuestionIndex < question.length){
    handleNextButton();
  }
  else{
    startQuiz();
  }
})

startQuiz()
