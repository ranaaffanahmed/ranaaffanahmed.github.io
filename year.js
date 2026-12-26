// Keeps the copyright year up to date: 2026, then 2026–2027, and so on
const year = new Date().getFullYear();
if (year > 2026) document.getElementById("year").textContent = `2026–${year}`;
