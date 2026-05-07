
//  the emportant 50%
const subscribeButtons = document.querySelectorAll(".subscribe-btn");
const subscriptionList = document.getElementById("subscription-list");
const count = document.getElementById("subscription-count");

const modal = document.getElementById("payment-modal");
const modalTitle = document.getElementById("modal-title");
const originalPrice = document.getElementById("original-price");
const finalPrice = document.getElementById("final-price");
const payBtn = document.getElementById("pay-btn");
const closeModal = document.querySelector(".close");

//  the emportant 50%
let subscriptions = [];

let selectedCourse = null;

subscribeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.parentElement;
    const title = card.getAttribute("data-title");
    const tier = card.getAttribute("data-tier");
    const price = +card.getAttribute("data-price");

    if(tier === "Free"){
      if(!subscriptions.find(s => s.title === title)){
        subscriptions.push({title, tier, price});
        btn.textContent = "Unsubscribe";
        renderSubscriptions();
      }
    } else {
      // Open Modal
      selectedCourse = {title, tier, price};
      modalTitle.textContent = `${title} - ${tier}`;
      originalPrice.textContent = price;
      finalPrice.textContent = Math.round(price * 0.9); // خصم 10%
      modal.style.display = "flex";
    }
  });
});

payBtn.addEventListener("click", () => {
  if(selectedCourse && !subscriptions.find(s => s.title === selectedCourse.title)){
    subscriptions.push({...selectedCourse, price: Math.round(selectedCourse.price*0.9)});
    renderSubscriptions();
  }
  modal.style.display = "none";
  document.querySelectorAll(".course-card").forEach(card=>{
    if(card.getAttribute("data-title") === selectedCourse.title){
      card.querySelector(".subscribe-btn").textContent="Unsubscribe";
    }
  });
  selectedCourse = null;
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  selectedCourse = null;
});

function renderSubscriptions(){
  subscriptionList.innerHTML = "";
  subscriptions.forEach(sub => {
    const li = document.createElement("li");
    li.textContent = `${sub.title} - ${sub.tier} - $${sub.price}`;
    subscriptionList.appendChild(li);
  });
  count.textContent = subscriptions.length;
}
