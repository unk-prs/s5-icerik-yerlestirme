// bu satırı silmeyin
import { siteContent } from "./content.js";
console.log("Site içeriği", siteContent);

/* Kodlar buradan aşağıya */
document.getElementById("logo-img").src = siteContent.images["logo-img"];
const navA = document.querySelectorAll('nav a');
navA.forEach(a => a.classList.add('italic'));
const links = Array.from(navA);

links.forEach((link, index) => {
  const key = `nav-item-${index + 1}`;
  const text = siteContent.nav[key];
  if (text) {
    link.textContent = text;
  }
});

document.querySelector(".cta .cta-text h1").textContent = siteContent.cta.h1;
document.querySelector(".cta .cta-text button").textContent = siteContent.cta.button;
document.getElementById("cta-img").src = siteContent.images["cta-img"];

document.getElementById("middle-img").src = siteContent.images["accent-img"];
