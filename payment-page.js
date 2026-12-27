const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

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

let travellers = 1;
let embassyFeePaid = false;
let visaType = "tourist";
const paymentNowAmount = $("#paymentNowAmount");
const paymentPayNowAmount = $("#paymentPayNowAmount");
const paymentLaterAmount = $("#paymentLaterAmount");
const paymentLaterFee = $("#paymentLaterFee");
const processingFeeAmount = $("#processingFeeAmount");
const embassyFeeAmount = $("#embassyFeeAmount");
const embassyFeeRow = $("#embassyFeeRow");
const paymentTravellerCount = $("#paymentTravellerCount");
const paymentVisaCopy = $("#paymentVisaCopy");
const paymentCitySelect = $("#paymentCitySelect");
const paymentReserveLink = $("#paymentReserveLink");

function formatIndianRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function updatePayment() {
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
  paymentTravellerCount.textContent = String(travellers);

  const message = [
    "Golden Gateway payment enquiry",
    `Visa type: ${visaType === "business" ? "Business visa" : "Tourist B1/B2 visa"}`,
    `Travellers: ${travellers}`,
    `Interview city: ${paymentCitySelect.value}`,
    `Embassy fee paid: ${embassyFeePaid ? "Yes" : "No"}`,
    `Pay now: ${formatIndianRupees(payNow)}`,
    `Service fee after appointment: ${formatIndianRupees(serviceFee)}`
  ].join("\n");
  paymentReserveLink.href = `https://wa.me/919166854460?text=${encodeURIComponent(message)}`;
}

$("#paymentTravellerMinus").addEventListener("click", () => {
  travellers = Math.max(1, travellers - 1);
  updatePayment();
});
$("#paymentTravellerPlus").addEventListener("click", () => {
  travellers = Math.min(10, travellers + 1);
  updatePayment();
});

paymentCitySelect.addEventListener("change", updatePayment);

$$(".payment-tabs button").forEach(tab => tab.addEventListener("click", () => {
  $$(".payment-tabs button").forEach(button => {
    button.classList.remove("active");
    button.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  visaType = tab.dataset.paymentType;
  paymentVisaCopy.textContent = visaType === "business"
    ? "Business visa in 1 month · for meetings, conferences and short work trips."
    : "Tourist visa in 1-3 months · for holidays and visiting family or friends.";
  updatePayment();
}));

$$(".embassy-toggle button").forEach(button => button.addEventListener("click", () => {
  $$(".embassy-toggle button").forEach(option => {
    option.classList.remove("active");
    option.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  embassyFeePaid = button.dataset.paid === "yes";
  updatePayment();
}));

updatePayment();
