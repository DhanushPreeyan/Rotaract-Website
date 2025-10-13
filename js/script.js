// =========================
// Board Members Rendering
// =========================
const boardMembers = [
  { id: 1, name: "Rtr. Sivakumar Engunan", position: "President", image: "Rtr.Sivakumar Engunan.JPG" },
  { id: 2, name: "Rtr. Raghul", position: "Secretary", image: "Rtr Raghul.PNG" },
  { id: 3, name: "Rtr. PP Yuvaraj", position: "Club Advisor", image: "Rtr. Pres. Yuvaraj Sanbal.jpg" },
  { id: 4, name: "Rtr. PP Kumar", position: "Club Trainer", image: "Rtr.PP.Kumar.jpg" },
  { id: 5, name: "Rtr. PP Kokila", position: "Chief Sergeant at Arms", image: "Rtr. PP. Kokila. S.jpg" },
  { id: 6, name: "Rtr. Srinivasan", position: "Special Aid to President", image: "" },
  { id: 7, name: "Rtr. Damodharan", position: "Vice President", image: "Rtr. Damu.jpg" },
  { id: 8, name: "Rtr. Akash", position: "Chairman (Blood Donation)", image: "Rtr Akash M.jpg" },
  { id: 9, name: "Rtr. Praneeth", position: "Foundation Chairman", image: "Rtr. Praneeth.jpg" },
  { id: 10, name: "Rtr. Akshaya Balaji", position: "Professional Service Director", image: "Rtr Akshaya Balaji A.jpg" },
  { id: 11, name: "Rtr. Sabarish Ram", position: "Club Service Director", image: "Rtr. Sabarish Ram.jpg" },
  { id: 12, name: "Rtr. Parameswaran", position: "Community Service Director", image: "Rtr.Parameswaran.jpg" },
  { id: 13, name: "Rtr. Praseeja", position: "International Service Director", image: "Rtr.Praseeja.S.K.jpg" },
  { id: 14, name: "Rtr. Hariharan", position: "Treasurer", image: "Rtr.Hariharan.png" },
  { id: 15, name: "Rtr. Pradeep Kumar", position: "Deputy Club Service", image: "Rtr. Pradeep Kumar.jpg" },
  { id: 16, name: "Rtr. Srinidhi", position: "Asst. Club Service", image: "Rtr.Srinidhi Chandrasekaran.jpg" },
  { id: 17, name: "Rtr. Shakthi Aravindhan", position: "Asst. Club Service", image: "Rtr.Shakthi Aravindhan V.jpg" },
  { id: 18, name: "Rtr. Sairam", position: "Joint Secretary", image: "" },
  { id: 19, name: "Rtr. Karthi", position: "Editorial Team", image: "" },
  { id: 20, name: "Rtr. Thamizh", position: "Editorial Team", image: "RTR. TAMIZHARASI.jpg" },
  { id: 21, name: "Rtr. Aasthik Dharman", position: "Public Image Chairman", image: "Rtr. Aasthik Dharman.jpg" },
  { id: 22, name: "Rtr. Razul Parveen", position: "Joint Secretary", image: "Rtr..Razul Parveen.jpg" },
  { id: 23, name: "Rtr. Preethi", position: "Green Rotaractor Head", image: "Rtr Preethi selva.jpg" },
  { id: 24, name: "Rtr. Maniraja", position: "Editorial Mentor", image: "Rtr Maniraja.webp" },
  { id: 25, name: "Rtr. Reshma", position: "Deputy Sergeant at Arms", image: "Rtr Reshma.jpg" },
  { id: 26, name: "Rtr. Harini", position: "Chairman (Woman Development)", image: "Rtr. Harini.jpeg" },
  { id: 27, name: "Rtr. Jothika", position: "Asst. Community", image: "Rtr.Jothika.jpg" },
  { id: 28, name: "Rtr. Dhanushia", position: "Social Media Branding", image: "Rtr.Dhanushia.JPG" },
  { id: 29, name: "Rtr. Sree Dharshini", position: "Asst. Professional", image: "Rtr. Sree Dharshini.jpg" },
  { id: 30, name: "Rtr. Mohini", position: "Social Media Branding", image: "" },
  { id: 31, name: "Rtr. Vijaya Rajah", position: "Asst. Community", image: "Rtr. VijayaaRajah.jpg" },
  { id: 32, name: "Rtr. Swarana Priya", position: "Membership Chairman", image: "Rtr Swarna Priya Govindarajan.jpg" },
  { id: 33, name: "Rtr. Maneesha", position: "Vocational Service Director", image: "" },
  { id: 34, name: "Rtr. PP Sai Roshan", position: "Avenue Co-ordinator", image: "Rtr.PP.Sairoshan.jpg" },
  { id: 35, name: "Rtr. Mythili", position: "Avenue Co-ordinator", image: "Rtr.Mythili.jpg" },
  { id: 36, name: "Rtr. Mokeshwar", position: "Deputy Professional", image: "Rtr.Mokeshwar.jpg" },
  { id: 37, name: "Rtr. Saradha Priya", position: "Asst. Professional", image: "Rtr Saradha Priya.jpg" },
  { id: 38, name: "Rtr. Vasanth", position: "Learning Facilitator", image: "Rtr. Vasanth.jpg" },
  { id: 39, name: "Rtr. Swetha", position: "Public Relation Officer", image: "Rtr Swetha H .jpg" },
  { id: 40, name: "Rtr. Likhitha", position: "Asst. International", image: "Rtr Likhitha.jpg" },
  { id: 41, name: "Rtr. Dhanush Preeyan S", position: "Deputy International", image: "Rtr. Dhanush Preeyan S.jpg" },
  { id: 42, name: "Rtr. Rakash", position: "Asst. Sergeant at Arms", image: "Rtr Akash S.jpg" },
  { id: 43, name: "Rtr. Lekha", position: "Asst. Professional", image: "Rtr Lekha A.jpg" },
  { id: 44, name: "Rtr. Tamilnesan", position: "Asst. Community", image: "Rtr. Thamiz nesan M.png" }
];

const container = document.getElementById("membersGrid");

if (container) {
  boardMembers.forEach(member => {
    const card = document.createElement("div");
    card.classList.add("member-card");
    card.innerHTML = `
      <img src="images/Board Members/${member.image}" alt="${member.name}" class="member-photo" onerror="this.onerror=null;this.src='images/club-logo.jpg';">
      <h3>${member.name}</h3>
      <p>${member.position}</p>
    `;
    container.appendChild(card);
  });
}

// =========================
// Navbar Mobile Toggle
// =========================
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("open");
  });
}

// =========================
// Smooth Scrolling for Nav Links
// =========================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    if (link.hash !== "" && document.querySelector(link.hash)) {
      e.preventDefault();
      document.querySelector(link.hash).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// =========================
// Contact Form Handling
// =========================
const contactForm = document.querySelector(".contact-form form");

if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    contactForm.reset();
  });
}
