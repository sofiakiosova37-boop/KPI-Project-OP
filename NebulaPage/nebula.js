const backContainer = document.getElementById('BackButt');
if (backContainer) { 
const backButton = document.createElement('button');
backButton.textContent = 'Menu';
backButton.classList.add('Back');
backButton.addEventListener('click', () => {
    window.location.href = '../homepage/index.html'; 
});
backContainer.appendChild(backButton);
}

const container = document.getElementById('QuizNebula');
if (container) { 
const NebulaQuiz = document.createElement('button');
NebulaQuiz.textContent = 'Quiz';
NebulaQuiz.addEventListener('click', () => {
    window.location.href = '../QuizNebula/QuizNebula.html';
});
NebulaQuiz.classList.add('QuizButton');
container.appendChild(NebulaQuiz);
}