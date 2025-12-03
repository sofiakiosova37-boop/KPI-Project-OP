const container1 = document.getElementById('Button1');
if (container1) { 
const NebulaButton = document.createElement('button');
NebulaButton.textContent = 'Nebula';
NebulaButton.addEventListener('click', () => {
    window.location.href = '../NebulaPage/nebula.html';
});
NebulaButton.classList.add('ButtonList');
container1.appendChild(NebulaButton);
}

const container2 = document.getElementById('Button2');
if (container2) { 
const MapButton = document.createElement('button');
MapButton.textContent = 'Sky Map';
MapButton.classList.add('ButtonList');
MapButton.addEventListener('click', () => {
    window.location.href = '../Constellations/constellations.html'; 
});
container2.appendChild(MapButton);
}

const container3 = document.getElementById('Button3');
if (container3) { 
const StarButton = document.createElement('button');
StarButton.textContent = 'Star';
StarButton.classList.add('ButtonList');
StarButton.addEventListener('click', () => {
    window.location.href = '../Stars/star.html'; 
});
container3.appendChild(StarButton);
}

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
 
