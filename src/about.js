import location from "./images/about/location.jpg";
import "./about.css";

export function loadAbout() {
  const content = document.getElementById("content");
  const aboutDiv = document.createElement("div");
  aboutDiv.classList.add("about");

  content.innerHTML = "";

  aboutDiv.innerHTML = `
        <img src="${location}" width="500" height="300">
        <h3>
            Located at: Chihu Rock, Liyue Harbor, Sea of Clouds, Liyue
        </h3>
    `;

  content.append(aboutDiv);
}
