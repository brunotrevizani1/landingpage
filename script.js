const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const faqItems = document.querySelectorAll(".faq-item");
const whatsappBtn = document.getElementById("whatsappBtn");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");

  const icon = menuBtn.querySelector("i");

  if (nav.classList.contains("active")) {
    icon.className = "ri-close-line";
  } else {
    icon.className = "ri-menu-line";
  }
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuBtn.querySelector("i").className = "ri-menu-line";
  });
});

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

/*
  TROCA AQUI PELO TEU NÚMERO

  Exemplo:
  Se teu número for (51) 99999-8888, fica:
  const numeroWhatsapp = "5551999998888";

  55 = Brasil
  51 = DDD
  resto = teu número
*/

const numeroWhatsapp = "5551992608353";

const mensagem = encodeURIComponent(
  "Olá! Tenho interesse em testar o sistema de agendamento para minha barbearia.",
);

whatsappBtn.href = `https://wa.me/${numeroWhatsapp}?text=${mensagem}`;
whatsappBtn.target = "_blank";
