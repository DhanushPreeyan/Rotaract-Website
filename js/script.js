// =========================
// Board Members Rendering
// =========================
const boardMembers = [
  { id: 1, name: "Rtr. Sivakumar Engunan", position: "President" },
  { id: 2, name: "Rtr. Raghul", position: "Secretary" },
  { id: 3, name: "Rtr. PP Yuvaraj", position: "Club Advisor" },
  { id: 4, name: "Rtr. PP Kumar", position: "Club Trainer" },
  { id: 5, name: "Rtr. PP Kokila", position: "Chief Sergeant at Arms" },
  { id: 6, name: "Rtr. Srinivasan", position: "Special Aid to President" },
  { id: 7, name: "Rtr. Damodharan", position: "Vice President" },
  { id: 8, name: "Rtr. Akash", position: "Chairman (Blood Donation)" },
  { id: 9, name: "Rtr. Praneeth", position: "Foundation Chairman" },
  { id: 10, name: "Rtr. Akshaya Balaji", position: "Professional Service Director" },
  { id: 11, name: "Rtr. Sabarish Ram", position: "Club Service Director" },
  { id: 12, name: "Rtr. Parameswaran", position: "Community Service Director" },
  { id: 13, name: "Rtr. Praseej", position: "International Service Director" },
  { id: 14, name: "Rtr. Hariharan", position: "Treasurer" },
  { id: 15, name: "Rtr. Pradeep Kumar", position: "Deputy Club Service" },
  { id: 16, name: "Rtr. Srinidhi", position: "Asst. Club Service" },
  { id: 17, name: "Rtr. Shakthi Aravindhan", position: "Asst. Club Service" },
  { id: 18, name: "Rtr. Sairam", position: "Joint Secretary" },
  { id: 19, name: "Rtr. Karthi", position: "Editorial Team" },
  { id: 20, name: "Rtr. Thamizh", position: "Editorial Team" },
  { id: 21, name: "Rtr. Aasthik Dharman", position: "Public Image Chairman" },
  { id: 22, name: "Rtr. Razul Parveen", position: "Joint Secretary" },
  { id: 23, name: "Rtr. Preethika", position: "Green Rotaractor Head" },
  { id: 24, name: "Rtr. Maniraja", position: "Editorial Mentor" },
  { id: 25, name: "Rtr. Reshma", position: "Deputy Sergeant at Arms" },
  { id: 26, name: "Rtr. Harini", position: "Chairman (Woman Development)" },
  { id: 27, name: "Rtr. Jothika", position: "Asst. Community" },
  { id: 28, name: "Rtr. Dhanushia", position: "Social Media Branding" },
  { id: 29, name: "Rtr. Sree Dharshini", position: "Asst. Professional" },
  { id: 30, name: "Rtr. Mohini", position: "Social Media Branding" },
  { id: 31, name: "Rtr. Vijaya Rajah", position: "Asst. Community" },
  { id: 32, name: "Rtr. Swarana Priya", position: "Membership Chairman" },
  { id: 33, name: "Rtr. Maneesha", position: "Vocational Service Director" },
  { id: 34, name: "Rtr. PP Sai Roshan", position: "Avenue Co-ordinator" },
  { id: 35, name: "Rtr. Mythili", position: "Avenue Co-ordinator" },
  { id: 36, name: "Rtr. Mokeshwar", position: "Deputy Professional" },
  { id: 37, name: "Rtr. Saradha Priya", position: "Asst. Professional" },
  { id: 38, name: "Rtr. Vasanth", position: "Learning Facilitator" },
  { id: 39, name: "Rtr. Swetha", position: "Public Relation Officer" },
  { id: 40, name: "Rtr. Likhitha", position: "Asst. International" },
  { id: 41, name: "Rtr. Dhanush Preeyan S", position: "Deputy International" },
  { id: 42, name: "Rtr. Rakash", position: "Asst. Sergeant at Arms" },
  { id: 43, name: "Rtr. Lekha", position: "Asst. Professional" },
  { id: 44, name: "Rtr. Tamilnesan", position: "Asst. Community" }
];

const container = document.getElementById("membersGrid");

if (container) {
  boardMembers.forEach(member => {
    const card = document.createElement("div");
    card.classList.add("member-card");
    card.innerHTML = `
      <div class="member-avatar"><i class="fas fa-user"></i></div>
      <h3>${member.name}</h3>
      <p>${member.position}</p>
      <div class="member-social">
        <a href="#"><i class="fab fa-facebook"></i></a>
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-linkedin"></i></a>
      </div>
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
