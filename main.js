// bu satırı silmeyin
import { siteContent } from "./content.js";
console.log("Site içeriği", siteContent);

/* Kodlar buradan aşağıya */
document.getElementById("logo-img").src = siteContent.images["logo-img"];
const navA = document.querySelectorAll('nav a');
navA.forEach(a => a.classList.add('italic'));
console.log(navA);
