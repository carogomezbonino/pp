// MENU
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => menu.classList.toggle("active"));

// COLLAPSIBLES
document.querySelectorAll(".collapsible").forEach(btn=>{
  btn.addEventListener("click",()=>{
    btn.classList.toggle("active");
    const content = btn.nextElementSibling;
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
});

// MODALES
const modals = document.querySelectorAll(".modal");
const cards = document.querySelectorAll(".card");
const closes = document.querySelectorAll(".close");

cards.forEach(card=>{
  card.addEventListener("click",()=>{
    const id = card.dataset.modal;
    document.getElementById(id).style.display="block";
  });
});
closes.forEach(c=>{
  c.addEventListener("click",()=>c.closest(".modal").style.display="none");
});
window.onclick = e=>{
  modals.forEach(m=>{if(e.target===m){m.style.display="none";}});
};
