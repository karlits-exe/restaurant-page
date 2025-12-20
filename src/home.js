import heroImageSrc from './images/hero.jpg';

const heroDiv = document.createElement('div');
heroDiv.classList.add('hero');

// const heroHeading = document.createElement('h1');
// heroHeading.textContent = 'Welcome to Our Restaurant';

// hero paragraph

const heroParagraphDiv = document.createElement('div');
heroParagraphDiv.classList.add('hero-paragraph');

const heroParagraph = document.createElement('h2');
heroParagraph.textContent = 'Wanmin Restaurant';

const heroParagraph2 = document.createElement("h2");
heroParagraph2.textContent = "A New Twist On An Old Classic";

heroParagraphDiv.appendChild(heroParagraph);
heroParagraphDiv.appendChild(heroParagraph2);
heroDiv.appendChild(heroParagraphDiv);

// hero image
const heroImageDiv = document.createElement('div');
heroImageDiv.classList.add('hero-image-div');
const heroImage = document.createElement('img');
heroImage.src = heroImageSrc;
heroImage.alt = 'Delicious food served at our restaurant';
heroImage.classList.add('hero-image');
heroImageDiv.appendChild(heroImage);
heroDiv.appendChild(heroImageDiv);


export function loadHome() {
    const content = document.getElementById('content');
    content.innerHTML = '';
    content.appendChild(heroDiv);
}