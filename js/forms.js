(function () {
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");
  const browserLanguage = (navigator.language || "en").slice(0, 2).toLowerCase();
  const supportedLanguages = ["pt", "en", "es"];
  const language = supportedLanguages.includes(requestedLanguage)
    ? requestedLanguage
    : supportedLanguages.includes(browserLanguage)
    ? browserLanguage
    : "en";

  document.documentElement.lang = language === "pt" ? "pt-BR" : language === "es" ? "es" : "en";

  const titles = {
    pt: "Fale com a Jirando | Consultoria Atlassian",
    en: "Contact Jirando | Atlassian Consulting",
    es: "Contacta con Jirando | Consultoría Atlassian"
  };
  const isThankYouPage = window.location.pathname.includes("/thanks/");
  const thankYouTitles = {
    pt: "Mensagem enviada | Jirando",
    en: "Message sent | Jirando",
    es: "Mensaje enviado | Jirando"
  };
  document.title = isThankYouPage ? thankYouTitles[language] : titles[language];
  const descriptions = {
    pt: "Fale com a Jirando sobre consultoria, implementação e migração Atlassian.",
    en: "Contact Jirando about Atlassian consulting, implementation, and migration.",
    es: "Contacta con Jirando sobre consultoría, implementación y migración Atlassian."
  };
  const thankYouDescriptions = {
    pt: "Sua mensagem foi enviada à equipe Jirando.",
    en: "Your message has been sent to the Jirando team.",
    es: "Tu mensaje se envió al equipo de Jirando."
  };
  document.querySelector('meta[name="description"]')?.setAttribute("content", isThankYouPage ? thankYouDescriptions[language] : descriptions[language]);

  document.querySelectorAll(".lang-text").forEach((node) => {
    const translated = node.getAttribute(`data-${language}`);
    if (translated) node.textContent = translated;
  });

  document.querySelectorAll("[data-form-language]").forEach((link) => {
    if (link.dataset.formLanguage === language) link.setAttribute("aria-current", "true");
  });

  const homePages = { pt: "/pt-br.html", en: "/en-us.html", es: "/es-es.html" };
  document.querySelector(".forms-back")?.setAttribute("href", homePages[language]);

  const currentYear = document.getElementById("currentYear");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();
