const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const heroSlides = $$(".hero-slide");
let heroSlideIndex = 0;
if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[heroSlideIndex].classList.remove("active");
    heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
    heroSlides[heroSlideIndex].classList.add("active");
  }, 5000);
}

$("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-email-share]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const pageTitle = document.title;
    const pageUrl = window.location.href;
    link.href = `mailto:goldengetaway07@gmail.com?subject=${encodeURIComponent(pageTitle)}&body=${encodeURIComponent(`Take a look: ${pageUrl}`)}`;
    window.location.href = link.href;
  });
});

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$("a", mainNav).forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

let travellers = 1;
const travellerCount = $("#travellerCount");
const paymentTravellerCount = $("#paymentTravellerCount");
const paymentNowAmount = $("#paymentNowAmount");
const paymentPayNowAmount = $("#paymentPayNowAmount");
const paymentLaterAmount = $("#paymentLaterAmount");
const paymentLaterFee = $("#paymentLaterFee");
const processingFeeAmount = $("#processingFeeAmount");
const embassyFeeAmount = $("#embassyFeeAmount");
const embassyFeeRow = $("#embassyFeeRow");
let embassyFeePaid = false;

function formatIndianRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function updatePaymentAmounts() {
  const processingFee = 5000 * travellers;
  const embassyFee = 18130 * travellers;
  const serviceFee = 20000 * travellers;
  const payNow = embassyFeePaid ? processingFee : processingFee + embassyFee;

  paymentNowAmount.textContent = formatIndianRupees(payNow);
  paymentPayNowAmount.textContent = formatIndianRupees(payNow);
  paymentLaterAmount.textContent = formatIndianRupees(serviceFee);
  paymentLaterFee.textContent = formatIndianRupees(serviceFee);
  processingFeeAmount.textContent = formatIndianRupees(processingFee);
  embassyFeeAmount.textContent = formatIndianRupees(embassyFee);
  embassyFeeRow.hidden = embassyFeePaid;
}

function updateTravellers() {
  travellerCount.textContent = `${travellers} ${travellers === 1 ? "traveller" : "travellers"}`;
  paymentTravellerCount.textContent = String(travellers);
  updatePaymentAmounts();
}
$("#travellerMinus").addEventListener("click", () => {
  travellers = Math.max(1, travellers - 1);
  updateTravellers();
});
$("#travellerPlus").addEventListener("click", () => {
  travellers = Math.min(10, travellers + 1);
  updateTravellers();
});
$("#paymentTravellerMinus").addEventListener("click", () => {
  travellers = Math.max(1, travellers - 1);
  updateTravellers();
});
$("#paymentTravellerPlus").addEventListener("click", () => {
  travellers = Math.min(10, travellers + 1);
  updateTravellers();
});

const citySelect = $("#citySelect");
const paymentCitySelect = $("#paymentCitySelect");
const selectedCity = $("#selectedCity");
function setCity(city) {
  selectedCity.textContent = city;
  citySelect.value = city;
  paymentCitySelect.value = city;
  $$(".city-option").forEach(option => {
    const active = option.dataset.city === city;
    option.classList.toggle("active", active);
    option.querySelector("span").textContent = active ? "✓" : "";
  });
}
citySelect.addEventListener("change", () => setCity(citySelect.value));
paymentCitySelect.addEventListener("change", () => setCity(paymentCitySelect.value));
$$(".city-option").forEach(option => option.addEventListener("click", () => setCity(option.dataset.city)));

$$(".visa-tabs button").forEach(tab => tab.addEventListener("click", () => {
  $$(".visa-tabs button").forEach(button => button.classList.remove("active"));
  tab.classList.add("active");
}));

const paymentVisaCopy = $("#paymentVisaCopy");
$$(".payment-tabs button").forEach(tab => tab.addEventListener("click", () => {
  $$(".payment-tabs button").forEach(button => {
    button.classList.remove("active");
    button.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  paymentVisaCopy.textContent = tab.dataset.paymentType === "business"
    ? "Business visa in 1 month · for meetings, conferences and short work trips."
    : "Tourist visa in 1-3 months · for holidays and visiting family or friends.";
}));

$$(".embassy-toggle button").forEach(button => button.addEventListener("click", () => {
  $$(".embassy-toggle button").forEach(option => {
    option.classList.remove("active");
    option.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  embassyFeePaid = button.dataset.paid === "yes";
  updatePaymentAmounts();
}));

const modal = $("#consultModal");
function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#leadForm input").focus(), 50);
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
$$("[data-open-consult]").forEach(button => button.addEventListener("click", openModal));
$$("[data-close-modal]").forEach(button => button.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});
$("#startApplication").addEventListener("click", openModal);

const WHATSAPP_NUMBER = "919166854460";
$("#leadForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Golden Gateway consultation enquiry",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Email: ${data.get("email")}`,
    `Visa category: ${data.get("visa")}`,
    `Travellers: ${travellers}`,
    `Interview city: ${selectedCity.textContent}`
  ].join("\n");

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp business number in app.js before using this form.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
