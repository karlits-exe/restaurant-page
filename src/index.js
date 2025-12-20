// import { greeting } from './greeting.js';
import './styles.css';
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

const contentDiv = document.getElementById('content');
const homeButton = document.getElementById('home-button');
const menuButton = document.getElementById('menu-button');
const aboutButton = document.getElementById('about-button');

menuButton.addEventListener("click", (e) => {
    loadMenu();
});

homeButton.addEventListener("click", (e) => {{
    loadHome();
}});

aboutButton.addEventListener("click", (e) => {
    // console.log(e);
    loadAbout();
})

// by default, load home
loadHome();

