const seatGrid = document.getElementById("seat-grid");
const libraryInput = document.getElementById("library");
const dateInput = document.getElementById("booking-date");
const timeInput = document.getElementById("time-slot");
const selectedSeatText = document.getElementById("selected-seat");
const reserveButton = document.getElementById("reserve-btn");
const resultBox = document.getElementById("booking-result");
const seatSummary = document.getElementById("seat-summary");
const toast = document.getElementById("toast");

const seatIds = Array.from({length: 30}, (_, i) => `S${String(i + 1).padStart(2, "0")}`);
let selectedSeat = null;
let activeBooking = JSON.parse(localStorage.getItem("lpuLibraryBooking") || "null");
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localDate;
dateInput.value = localDate;

function storageKey() {
  return `lpuSeatBookings:${libraryInput.value}:${dateInput.value}:${timeInput.value}`;
}
function getBookedSeats() {
  return JSON.parse(localStorage.getItem(storageKey()) || "[]");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}
function renderSeats() {
  selectedSeat = null;
  selectedSeatText.textContent = "No seat selected";
  reserveButton.disabled = true;
  seatGrid.innerHTML = "";
  const booked = getBookedSeats();
  seatIds.forEach(id => {
    const button = document.createElement("button");
    button.className = "seat";
    button.type = "button";
    button.textContent = id;
    button.setAttribute("aria-label", `Seat ${id}${booked.includes(id) ? ", booked" : ", available"}`);
    if (booked.includes(id)) {
      button.disabled = true;
      button.title = "Already booked in this browser";
    } else {
      button.addEventListener("click", () => {
        document.querySelectorAll(".seat.selected").forEach(s => s.classList.remove("selected"));
        button.classList.add("selected");
        selectedSeat = id;
        selectedSeatText.textContent = `${id} · ${libraryInput.value}`;
        reserveButton.disabled = false;
      });
    }
    seatGrid.appendChild(button);
  });
  seatSummary.textContent = `${seatIds.length - booked.length} of ${seatIds.length} seats available`;
}
function renderBooking() {
  if (!activeBooking) {
    resultBox.innerHTML = `<div class="empty-icon">⌁</div><div><h3>No active reservation</h3><p class="muted">Your confirmed demo booking will appear here.</p></div>`;
    return;
  }
  resultBox.innerHTML = `
    <div class="empty-icon">✓</div>
    <div style="flex:1;min-width:180px">
      <h3>Seat reserved successfully</h3>
      <p class="muted">Keep this booking code for your reference.</p>
      <div class="booking-details">
        <div><small>BOOKING CODE</small><strong>${activeBooking.code}</strong></div>
        <div><small>SEAT</small><strong>${activeBooking.seat}</strong></div>
        <div><small>LIBRARY</small><strong>${activeBooking.library}</strong></div>
        <div><small>DATE</small><strong>${activeBooking.date}</strong></div>
        <div><small>TIME</small><strong>${activeBooking.time}</strong></div>
      </div>
    </div>
    <button class="cancel-btn" id="cancel-booking">Cancel booking</button>`;
  document.getElementById("cancel-booking").addEventListener("click", cancelBooking);
}
function reserveSeat() {
  if (!selectedSeat) return;
  const key = storageKey();
  const booked = JSON.parse(localStorage.getItem(key) || "[]");
  if (booked.includes(selectedSeat)) {
    showToast("That seat has just been booked. Please choose another.");
    renderSeats();
    return;
  }
  if (activeBooking) {
    showToast("Cancel your existing demo booking before making another.");
    return;
  }
  booked.push(selectedSeat);
  localStorage.setItem(key, JSON.stringify(booked));
  activeBooking = {
    code: "LPU-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    seat: selectedSeat, library: libraryInput.value,
    date: dateInput.value, time: timeInput.value, storageKey: key
  };
  localStorage.setItem("lpuLibraryBooking", JSON.stringify(activeBooking));
  renderSeats();
  renderBooking();
  showToast("Your demo seat has been reserved!");
}
function cancelBooking() {
  const booked = JSON.parse(localStorage.getItem(activeBooking.storageKey) || "[]");
  localStorage.setItem(activeBooking.storageKey, JSON.stringify(booked.filter(s => s !== activeBooking.seat)));
  activeBooking = null;
  localStorage.removeItem("lpuLibraryBooking");
  renderSeats();
  renderBooking();
  showToast("Your demo reservation was cancelled.");
}
[libraryInput, dateInput, timeInput].forEach(el => el.addEventListener("change", renderSeats));
reserveButton.addEventListener("click", reserveSeat);
renderSeats();
renderBooking();
