import friedEgg from './images/menu/fried_egg.jpg';
import fishermensToast from './images/menu/fishermens-toast.png';
import skewer from './images/menu/skewer.png';
import './menu.css';

// load menu page function
export function loadMenu() {
  const content = document.getElementById("content");
  const menuDiv = document.createElement("div");
  menuDiv.classList.add("menu");

  content.innerHTML = "";

  let menu = [
    {
      img: friedEgg,
      food: "Fried Egg",
      price: "200 mora",
    },
    {
      img: fishermensToast,
      food: "Fisherman's Toast",
      price: "1,025 mora",
    },
    {
      img: skewer,
      food: "Chicken-Mushroom Skewer",
      price: "450 mora",
    },
  ];

//   console.log(menu);

    menu.forEach(food => {
        const card = document.createElement('div');
        card.classList.add('card')

        card.innerHTML = `
        <img src="${food.img}" width="200" height="200">
        <h2>${food.food}</h2>
        <p>${food.price}</p>
        `;
        menuDiv.append(card)
    })

    // menuDiv.innerHTML = `
    //     <h1>menu</h1>
    //     `;

    content.append(menuDiv);
}
