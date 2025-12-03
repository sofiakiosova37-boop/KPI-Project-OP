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