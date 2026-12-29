'use strict';

const controls = document.querySelector('.languages');
const buttons = controls.querySelectorAll('button');
const preference = 'digimon-world-worldwide.language';
const menu = document.querySelector('.menu');
const navigation = document.querySelector('nav');
const legacyLinks = { '#fonctionnalites': 'guide.html', '#installation': 'install.html', '#aide': 'faq.html' };
if (document.querySelector('.cover') && legacyLinks[location.hash]) {
  location.replace(legacyLinks[location.hash] + location.search);
}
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

// Carry the language through internal links when storage is disabled.
function languageLinks(language) {
  for (const link of document.querySelectorAll('a[href*=".html"]')) {
    const url = new URL(link.href);
    if (url.origin !== location.origin) continue;
    url.searchParams.set('lang', language);
    link.href = url.href;
  }
}

let initial = new URLSearchParams(location.search).get('lang') === 'fr' ? 'fr' : 'en';
try {
  if (localStorage.getItem(preference) === 'fr') initial = 'fr';
} catch { languageLinks(initial); }
selectLanguage(initial);
controls.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    selectLanguage(button.value);
    try { localStorage.setItem(preference, button.value); }
    catch { languageLinks(button.value); }
  });
}

menu.hidden = false;
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  if (open) navigation.querySelector('a').focus();
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
