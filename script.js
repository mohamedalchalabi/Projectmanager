// Button im Hero-Bereich: einfache Interaktion
const heroBtn = document.getElementById('hero-btn');

heroBtn.addEventListener('click', () => {
  alert('Schön, dass du klickst! So fügt man Interaktivität mit JavaScript hinzu.');
});

// Kontaktformular: einfache Beispiel-Logik (ohne echtes Backend)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // verhindert das normale Neuladen der Seite

  const name = document.getElementById('name').value;

  // Hinweis: Hier wird aktuell nichts wirklich versendet.
  // Für echten Versand bräuchtest du ein Backend oder einen Dienst wie Formspree.
  status.textContent = `Danke, ${name}! (Hinweis: Dies ist nur eine Demo, es wurde nichts wirklich gesendet.)`;

  form.reset();
});
