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

const topContentH4 = document.querySelectorAll(".top-content .text-content h4");
const topComponentH4 = Array.from(topContentH4);
topComponentH4[0].textContent = siteContent["top-content"]["left-h4"];
topComponentH4[1].textContent = siteContent["top-content"]["right-h4"];

const topContentP = document.querySelectorAll(".top-content .text-content p");
const topComponentP = Array.from(topContentP);
topComponentP[0].textContent = siteContent["top-content"]["left-content"];
topComponentP[1].textContent = siteContent["top-content"]["right-content"];

const bottomContentH4 = document.querySelectorAll(".bottom-content .text-content h4");
const bottomComponentH4 = Array.from(bottomContentH4);
bottomComponentH4[0].textContent = siteContent["bottom-content"]["left-h4"];
bottomComponentH4[1].textContent = siteContent["bottom-content"]["middle-h4"];
bottomComponentH4[2].textContent = siteContent["bottom-content"]["right-h4"];

const bottomContentP = document.querySelectorAll(".bottom-content .text-content p");
const bottomComponentP = Array.from(bottomContentP);
bottomComponentP[0].textContent = siteContent["bottom-content"]["left-content"];
bottomComponentP[1].textContent = siteContent["bottom-content"]["middle-content"];
bottomComponentP[2].textContent = siteContent["bottom-content"]["right-content"];

document.querySelector(".contact h4").textContent = siteContent.contact["contact-h4"];
const contactP = document.querySelectorAll(".contact p");
const contactParagraphs = Array.from(contactP);
contactParagraphs[0].textContent = siteContent.contact["address"];
contactParagraphs[1].textContent = siteContent.contact["phone"];
contactParagraphs[2].textContent = siteContent.contact["email"];

const footerLink = document.querySelector("footer a");
footerLink.textContent = siteContent.footer["copyright"];
footerLink.classList.add("bold");
