const translations = {
  en: {
    message: "Something is taking root.",
    comingSoon: "COMING SOON",
    origin: "Born in Florianópolis, Brazil",
    credit: "by Janaina Philippi",
    languageNav: "Language",
    englishLabel: "English",
    portugueseLabel: "Portuguese",
  },
  "pt-BR": {
    message: "Algo está criando raízes.",
    comingSoon: "EM BREVE",
    origin: "Criado em Florianópolis, Brasil",
    credit: "por Janaina Philippi",
    languageNav: "Idioma",
    englishLabel: "Inglês",
    portugueseLabel: "Português",
  },
};

const languageButtons = document.querySelectorAll(".language-switch__button");
const translatedElements = document.querySelectorAll("[data-i18n]");
const accessibleLabels = document.querySelectorAll("[data-i18n-aria-label]");
const storageKey = "nemora-language";

function detectBrowserLanguage() {
  const primaryLanguage = navigator.language ?? "";

  return primaryLanguage.toLowerCase().startsWith("pt")
    ? "pt-BR"
    : "en";
}

function readSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(storageKey);
    return Object.hasOwn(translations, savedLanguage) ? savedLanguage : null;
  } catch {
    return null;
  }
}

function setLanguage(language, savePreference = false) {
  const selectedLanguage = Object.hasOwn(translations, language) ? language : "en";
  const copy = translations[selectedLanguage];

  document.documentElement.lang = selectedLanguage;

  translatedElements.forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });

  accessibleLabels.forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAriaLabel]);
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === selectedLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (savePreference) {
    try {
      localStorage.setItem(storageKey, selectedLanguage);
    } catch {
      // The selected language still applies for this visit when storage is unavailable.
    }
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language, true);
  });
});

setLanguage(readSavedLanguage() ?? detectBrowserLanguage());
