'use strict';

const controls = document.querySelector('.languages');
const buttons = controls.querySelectorAll('button');
const preference = 'digimon-world-remade.language';
const metadata = [...document.querySelectorAll('[data-fr]')].map(element => {
  const attribute = element.hasAttribute('aria-label') ? 'aria-label'
    : element.tagName === 'META' ? 'content' : null;
  const english = attribute ? element.getAttribute(attribute) : element.textContent;
  return { element, attribute, english };
});

function selectLanguage(language) {
  document.documentElement.lang = language;
  for (const { element, attribute, english } of metadata) {
    const value = language === 'fr' ? element.dataset.fr : english;
    if (attribute) element.setAttribute(attribute, value);
    else element.textContent = value;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.value === language));
  }
}

let initial = 'en';
try {
  if (localStorage.getItem(preference) === 'fr') initial = 'fr';
} catch { /* Storage is optional in private browsing. */ }
selectLanguage(initial);
controls.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    selectLanguage(button.value);
    try { localStorage.setItem(preference, button.value); }
    catch { /* Keep the active language for this visit. */ }
  });
}
