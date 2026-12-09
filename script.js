
 // 1
document.getElementById("profile-name").textContent = "Maftei Iustina";

// 2
const title = document.getElementById("profile-title");
title.textContent = title.textContent + " - Open to Work";

// 3
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs.length);

// 4
const bio_paragraphs = document.getElementsByClassName("bio-text");

for (let i = 0; i < bio_paragraphs.length; i++) {
    bio_paragraphs[i].style.color = "red";
}

// 5
const h2_elements = document.getElementsByTagName("h2");

for (let i = 0; i < h2_elements.length; i++) {
    h2_elements[i].style.fontSize = "20px";
    h2_elements[i].style.border = "1px solid #ccc";
}

// 6
const contact_links = document.getElementsByClassName("contact-link");

for (let i = 0; i < contact_links.length; i++) {
    contact_links[i].target = "_blank";
}

// 7
document.getElementById("location").textContent = "Remote";

// 8
const skills_list = document.getElementsByClassName("skill-item");

for (let i = 0; i < skills_list.length; i++) {
    skills_list[i].textContent = (i + 1) + " " + skills_list[i].textContent;
}

// 9
const li_elements = document.getElementsByTagName("li");
console.log(li_elements.length);

// 10
const projects = document.getElementsByClassName("project-item");

if (projects.length > 0) {
    projects[0].style.fontWeight = "bold";
}

// 11
const newSkill = document.createElement("li");
newSkill.textContent = "Git";
newSkill.className = "skill-item";

document.getElementById("skills-list").appendChild(newSkill);

// 12
const skills = document.getElementsByClassName("skill-item");

console.log("Before:", skills.length);

const anotherSkill = document.createElement("li");
anotherSkill.textContent = "JavaScript";
anotherSkill.className = "skill-item";

document.getElementById("skills-list").appendChild(anotherSkill);

console.log("After:", skills.length);

// 13
const newParagraph = document.createElement("p");
newParagraph.textContent = "My hobby is reading books.";
newParagraph.className = "bio-text";

document.getElementById("bio-section").appendChild(newParagraph);

// 14
const new_li = document.createElement("li");
new_li.textContent = "Weather Dashboard";
new_li.className = "project-item";

document.getElementById("projects-list").appendChild(new_li);

// 15
const newLi = document.createElement("li");
newLi.className = "contact-item";

const newLink = document.createElement("a");
newLink.className = "contact-link";
newLink.href = "https://www.linkedin.com";
newLink.textContent = "LinkedIn";

newLi.appendChild(newLink);

document.getElementById("contact-list").appendChild(newLi);

// 16
const NewDiv = document.createElement("div");
NewDiv.id = "certifications-section";

const NewH2 = document.createElement("h2");
NewH2.textContent = "Certifications";

const NewUl = document.createElement("ul");
NewUl.id = "cert-list";

NewDiv.appendChild(NewH2);
NewDiv.appendChild(NewUl);

document.getElementById("profile-card").appendChild(NewDiv);

// 17
const certifications = [
    "Responsive Web Design",
    "JavaScript",
    "Algorithms"
];

const certList = document.getElementById("certifications-section")
                          .getElementsByTagName("ul")[0];

for (let i = 0; i < certifications.length; i++) {
    const newLi = document.createElement("li");
    newLi.textContent = certifications[i];

    certList.appendChild(newLi);
}

// 18
const allSkills = document.getElementsByClassName("skill-item");

const totalParagraph = document.createElement("p");
totalParagraph.textContent = "Total skills: " + allSkills.length;

document.getElementById("header").appendChild(totalParagraph);

// 19
const newFooter = document.createElement("div");
newFooter.id = "footer";

const newParagraphs = document.createElement("p");
newParagraphs.textContent = "End of the profile - ";

const footerLink = document.createElement("a");
footerLink.href = "#header";
footerLink.textContent = "Back to Top";

newParagraphs.appendChild(footerLink);
newFooter.appendChild(newParagraphs);

document.getElementById("profile-card").appendChild(newFooter);

// 20
const allLinks = document.getElementById("profile-card")
                          .getElementsByTagName("a");

for (let i = 0; i < allLinks.length; i++) 
    {
    allLinks[i].style.color = "teal";
    }

const profileCard = document.getElementById("profile-card");

profileCard.style.fontSize = "20px";
profileCard.style.border = "1px solid";
