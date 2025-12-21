const API_KEY = "dwa4mgp1BWye2QftGMT6wBplJyqG9eU3";

const container = document.getElementById("events-container");
const paginationBox = document.getElementById("pagination");

const countrySelect = document.getElementById("countrySelect");

let currentPage = 0;
let totalPages = 1;

let searchQuery = "";
let searchTimeout;

let countryCode = "";

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", e => {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    searchQuery = e.target.value.trim();
    currentPage = 0;
    fetchEvents(currentPage);
  }, 400);
});


countrySelect.addEventListener("change", e => {
  countryCode = e.target.value;
  currentPage = 0;
  fetchEvents(currentPage);
});

async function fetchEvents(page = 0) {
  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${API_KEY}&page=${page}&size=16&keyword=${searchQuery}&countryCode=${countryCode}`;
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data._embedded?.events) {
      container.innerHTML = "<p>Немає подій.</p>";
      return;
    }

    const events = data._embedded.events;
    totalPages = data.page.totalPages;

    renderCards(events);
    renderPagination();

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>Помилка завантаження даних.</p>";
  }
}

function renderCards(events) {
  container.innerHTML = "";

  events.forEach(ev => {
    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
      <div class="event-image">
        <img src="${ev.images?.[0]?.url}">
      </div>
      <h3 class="event-title">${ev.name}</h3>
      <p class="event-date">${ev.dates?.start?.localDate || ""}</p>
      <p class="event-place">${ev._embedded?.venues?.[0]?.name || ""}</p>
    `;

    card.addEventListener("click", () => openEventModal(ev));

    container.appendChild(card);
  });
}

// function renderCards(events) {
//     container.innerHTML = "";

//     events.forEach(ev => {
//         const img = ev.images?.[0]?.url || "";
//         const name = ev.name;
//         const date = ev.dates?.start?.localDate || "Дата не вказана";
//         const venue = ev._embedded?.venues?.[0]?.name || "Невідоме місце";

//         const card = document.createElement("div");
//         card.classList.add("event-card");

//         card.innerHTML = `
//       <div class="event-image">
//         <img src="${img}" alt="${name}">
//       </div>
//       <h3 class="event-title">${name}</h3>
//       <p class="event-date">${date}</p>
//       <p class="event-place">${venue}</p>
//     `;

//         container.appendChild(card);
//     });
// }

function renderPagination() {
  paginationBox.innerHTML = "";

  const visible = 7;

  let start = Math.max(0, currentPage - 3);
  let end = Math.min(totalPages, start + visible);

  if (end - start < visible) {
    start = Math.max(0, end - visible);
  }

  for (let i = start; i < end; i++) {
    const dot = document.createElement("button");
    dot.classList.add("page-dot");
    if (i === currentPage) dot.classList.add("active");

    dot.textContent = i + 1;

    dot.addEventListener("click", () => {
      currentPage = i;
      fetchEvents(currentPage);
    });

    paginationBox.appendChild(dot);
  }
}

// ================================================================MODAL==============================================================

const ticketModal = document.getElementById('ticketModal');
const buyButtons = document.querySelectorAll('.buy-btn');
const closeBuy = document.getElementById('closeBuy');
const form = ticketModal.querySelector('form');
const title = ticketModal.querySelector('.modal-buy h2');
const subtitle = ticketModal.querySelector('.modal-buy p');

buyButtons.forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();

    closeEventModal();

    ticketModal.classList.add('active');
  });
});

closeBuy.addEventListener('click', () => {
  closeModal();
});

window.addEventListener('click', e => {
  if (e.target === ticketModal) closeModal();
});

form.addEventListener('submit', e => {
  e.preventDefault();

  form.style.display = 'none';
  title.style.display = 'none';
  subtitle.style.display = 'none';

  const thankYou = document.createElement('div');
  thankYou.classList.add('thank-you');
  thankYou.innerHTML = `
    <h2>Thank you for your purchase! 🎟️</h2>
    <p>Your ticket details will be sent to your phone number soon.</p>
  `;

  ticketModal.querySelector('.modal-buy').appendChild(thankYou);

  setTimeout(() => {
    thankYou.remove();
    form.reset();
    form.style.display = 'block';
    title.style.display = 'block';
    subtitle.style.display = 'block';
    ticketModal.classList.remove('active');
  }, 3000);
});

const eventModal = document.querySelector(".modal");
const closeEventModalBtn = document.getElementById("closeModal2");

function openEventModal(ev) {
  document.querySelector(".logo1 img").src =
    ev.images?.[0]?.url || "";


  document.querySelector(".pic1 img").src =
    ev.images?.[0]?.url || "";

  document.querySelector(".info p").textContent =
    ev.info || ev.pleaseNote || "No description available";

  document.querySelector(".when p").innerHTML = `
    ${ev.dates?.start?.localDate || ""}<br>
    ${ev.dates?.start?.localTime || ""}
  `;

  document.querySelector(".where p").innerHTML = `
    ${ev._embedded?.venues?.[0]?.city?.name || ""}, 
    ${ev._embedded?.venues?.[0]?.country?.name || ""}<br>
    ${ev._embedded?.venues?.[0]?.name || ""}
  `;

  document.querySelector(".who p").textContent = ev.name;

  eventModal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeModal() {
  form.reset();
  form.style.display = 'block';
  title.style.display = 'block';
  subtitle.style.display = 'block';
  const thankYou = ticketModal.querySelector('.thank-you');
  if (thankYou) thankYou.remove();
  ticketModal.classList.remove('active');
}

closeEventModalBtn.addEventListener("click", e => {
  e.preventDefault();
  closeEventModal();
});

function closeEventModal() {
  eventModal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

fetchEvents(currentPage);


// =============================================================MODAL=======================================================

const teamLink = document.getElementById("openTeamModal");
const teamModal = document.getElementById("teamModal");
const closeTeam = document.getElementById("closeTeamModal");
const snowBox = teamModal.querySelector(".team-snow");
const teamContent = teamModal.querySelector(".team-modal-content");

let snowInterval;

teamLink.addEventListener("click", e => {
  e.preventDefault();
  teamModal.classList.add("active");
  document.body.classList.add("modal-open");

  teamContent.style.animation = "teamFadeIn .3s ease forwards";
  startSnow();
});

closeTeam.addEventListener("click", closeTeamModal);

teamModal.addEventListener("click", e => {
  if (e.target === teamModal) closeTeamModal();
});

function closeTeamModal() {
  teamContent.style.animation = "teamFadeOut .25s ease forwards";

  setTimeout(() => {
    teamModal.classList.remove("active");
    document.body.classList.remove("modal-open");
    snowBox.innerHTML = "";
    clearInterval(snowInterval);
  }, 250);
}

/* ==================================================SNOW EFFECTS===================================================== */
function startSnow() {
  snowBox.innerHTML = "";
  clearInterval(snowInterval);

  snowInterval = setInterval(() => {
    const flake = document.createElement("span");
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 22 + Math.random() * 16 + "px";
    flake.style.animationDuration = 6 + Math.random() * 6 + "s";
    flake.style.opacity = Math.random();

    snowBox.appendChild(flake);
    setTimeout(() => flake.remove(), 13000);
  }, 220);
}