// Tabs
const tabs = document.querySelectorAll(".tab-btn");
const cards = document.querySelectorAll(".course-card");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const category = tab.getAttribute("data-tab");
    cards.forEach(card => {
      card.style.display = (category === "all" || card.getAttribute("data-category") === category) ? "block" : "none";
    });
  });
});

// Search
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const activeTab = document.querySelector(".tab-btn.active").getAttribute("data-tab");
  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const matchCategory = (activeTab === "all" || card.getAttribute("data-category") === activeTab);
    card.style.display = (title.includes(query) && matchCategory) ? "block" : "none";
  });
});

// Scroll Reveal
const revealCards = document.querySelectorAll(".course-card");
const revealOnScroll = () => {
  revealCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 50) {
      card.classList.add("show");
    }
  });
};
window.addEventListener("scroll", revealOnScroll);
// window.addEventListener("load", () => {
//   revealCards.forEach(card => card.classList.add("show")); // يظهر الكاردات كلها عند التحميل
//   revealOnScroll();
// });

// Modal
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalInfo = document.getElementById("modal-info");
const modalCode = document.getElementById("modal-code");
const modalLink = document.getElementById("modal-link");
const closeBtn = document.querySelector(".close");

const coursesData = {
  html: { title:"HTML", code: 'learning html Now' ,  link:"https://www.w3schools.com/html/" },
  css: { title:"CSS", info:"CSS example ~50 lines.",  code: 'learning css Now' , link:"https://www.w3schools.com/css/" },
  javascript: { title:"JavaScript", code: 'Learning javascript Now' , link:"https://www.w3schools.com/js/" },
  python: { title:"Python", code: 'Learning python Now' , link:"https://www.w3schools.com/python/" },
  tensorflow: { title:"TensorFlow", code: 'Learning tensorflow Now' , link:"https://www.tensorflow.org/" },
  pytorch: { title:"PyTorch", code:'Learning pytorch Now' , link:"https://pytorch.org/" },
  c: { title:"C", code:'Learning C Now', link:"https://www.w3schools.com/c/" },
  cpp: { title:"C++", code: 'Learning C++ Now' , link:"https://www.w3schools.com/cpp/" },
  java: { title:"Java", code: 'Learning java Now'  , link:"https://www.w3schools.com/java/" }
};

// Open modal
document.querySelectorAll(".info-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const course = btn.getAttribute("data-course");
    if(coursesData[course]){
      modalTitle.textContent = coursesData[course].title;
      modalInfo.textContent = coursesData[course].info;
      modalCode.textContent = coursesData[course].code;
      modalLink.href = coursesData[course].link;
      modal.classList.add("show");
    }
  });
});

// Close modal
closeBtn.addEventListener("click", () => modal.classList.remove("show"));
window.addEventListener("click", e => { if(e.target === modal) modal.classList.remove("show"); });

