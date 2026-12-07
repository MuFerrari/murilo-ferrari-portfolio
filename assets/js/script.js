/* ==========================================================================
   script.js: RF-4 (tema), RF-5 (idiomas PT/EN/ES), RF-3 (copiar e-mail).
   ES6+ puro, sem dependências.
   ========================================================================== */
"use strict";

/* ---------- Dicionário de traduções (RF-5) ----------
   Chave = valor de data-i18n no HTML. O texto em PT dentro do HTML é o fallback sem JS. */
const I18N = {
  pt: {
    skip: "Ir para o conteúdo", theme: "Alternar tema",
    nav_about: "Sobre", nav_projects: "Projetos", nav_exp: "Experiência", nav_edu: "Formação", nav_stack: "Stack", nav_contact: "Contato",
    hero_loc: "Sorocaba, São Paulo, Brasil",
    hero_role: "Desenvolvedor de Software | Estagiário de Redes e Infraestrutura",
    hero_sum: "Estudante de ADS na Fatec Sorocaba, unindo engenharia de software (Kotlin, Java, C#, SQL, Web) à vivência prática em redes, infraestrutura e NOC.",
    cta_cv: "Baixar currículo (PDF)", cta_projects: "Ver projetos",
    about_p: "Trabalhar com redes e suporte me ensinou como o software se comporta em produção. Isso muda a forma como escrevo código: mais resiliente, seguro e fácil de manter.",
    ab1_t: "Desenvolvimento de software", ab1_d: "Aplicações desktop, mobile e web, com foco em boas práticas, modelagem de dados e organização de código.",
    ab2_t: "Infraestrutura, redes e NOC", ab2_d: "Active Directory, DHCP, diagnóstico de conectividade, VPN, monitoramento e suporte técnico avançado.",
    ab3_t: "Segurança e governança", ab3_d: "Noções de segmentação de rede (VLAN), análise de riscos, pentest e LGPD, vistas em estudos e projetos acadêmicos.",
    p1: "App Android nativo para nutrição e rotina alimentar: base TBCA offline, calculadoras Harris-Benedict e Mifflin-St Jeor, busca de nutricionistas por localização, chat com Firebase e plano alimentar em PDF.",
    p2: "Sistemas em Java com POO e padrão MVC: controle de estado na interface (GameShop) e reservas de hotel com Java Swing e Oracle Database.",
    p3: "Estudos de arquitetura de software, incluindo um motor de order book de baixa latência em C (tabelas hash, filas de prioridade, alinhamento de cache e pools de memória).",
    p4: "Política de segurança (PTI), plano de análise de riscos e pentest, com aplicação das diretrizes da LGPD.",
    cat_arch: "Arquitetura", cat_sec: "Segurança", repo: "Ver repositório", now: "atual",
    e1_t: "Suporte e Gestão de Redes (NOC Nível 2)", e1_d: "Monitoramento da Infovia de Sorocaba, gestão de usuários no Active Directory, DHCP, diagnóstico de conectividade e visitas técnicas às unidades.",
    e2_t: "Suporte e Manutenção de TI (Nível 3)", e2_d: "Manutenção de hardware (desktops, notebooks, impressoras, estabilizadores) e padronização de Windows e Linux (Zorin OS).",
    edu1: "Tecnologia em Análise e Desenvolvimento de Sistemas (2025-2027)", edu2: "Ensino Médio e Técnico em Mecânica (2022-2024)",
    st1: "Linguagens", st2: "Frameworks e bancos", st3: "Infraestrutura e redes", st4: "Práticas e ferramentas",
    copy_email: "Copiar e-mail", copied: "E-mail copiado.", copy_fail: "Não foi possível copiar. Use o LinkedIn ou o WhatsApp."
  },
  en: {
    skip: "Skip to content", theme: "Toggle theme",
    nav_about: "About", nav_projects: "Projects", nav_exp: "Experience", nav_edu: "Education", nav_stack: "Stack", nav_contact: "Contact",
    hero_loc: "Sorocaba, São Paulo, Brazil",
    hero_role: "Software Developer | Network and Infrastructure Intern",
    hero_sum: "Systems Analysis and Development student at Fatec Sorocaba, combining software engineering (Kotlin, Java, C#, SQL, Web) with hands-on network, infrastructure and NOC work.",
    cta_cv: "Download resume (PDF)", cta_projects: "View projects",
    about_p: "Working in networks and support taught me how software behaves in production. It changes how I write code: more resilient, secure and maintainable.",
    ab1_t: "Software development", ab1_d: "Desktop, mobile and web applications, focused on best practices, data modeling and code organization.",
    ab2_t: "Infrastructure, networks and NOC", ab2_d: "Active Directory, DHCP, connectivity troubleshooting, VPN, monitoring and advanced technical support.",
    ab3_t: "Security and governance", ab3_d: "Network segmentation (VLAN), risk analysis, pentesting and GDPR-style compliance (LGPD), from academic studies and projects.",
    p1: "Native Android app for nutrition and eating routines: offline TBCA food database, Harris-Benedict and Mifflin-St Jeor calculators, location-based nutritionist search, Firebase chat and PDF meal plans.",
    p2: "Java systems using OOP and MVC: UI state control (GameShop) and hotel reservations with Java Swing and Oracle Database.",
    p3: "Software architecture studies, including a low-latency order book engine in C (hash tables, priority queues, cache alignment and memory pools).",
    p4: "Information security policy (PTI), risk analysis and pentest plan, applying LGPD guidelines.",
    cat_arch: "Architecture", cat_sec: "Security", repo: "View repository", now: "present",
    e1_t: "Network Support and Management (NOC Level 2)", e1_d: "Monitoring of Sorocaba's Infovia network, Active Directory user management, DHCP, connectivity troubleshooting and on-site visits.",
    e2_t: "IT Support and Maintenance (Level 3)", e2_d: "Hardware maintenance (desktops, laptops, printers, UPS units) and Windows and Linux (Zorin OS) standardization.",
    edu1: "Systems Analysis and Development (2025-2027)", edu2: "High School and Technical Degree in Mechanics (2022-2024)",
    st1: "Languages", st2: "Frameworks and databases", st3: "Infrastructure and networks", st4: "Practices and tools",
    copy_email: "Copy email", copied: "Email copied.", copy_fail: "Could not copy. Use LinkedIn or WhatsApp."
  },
  es: {
    skip: "Ir al contenido", theme: "Cambiar tema",
    nav_about: "Sobre mí", nav_projects: "Proyectos", nav_exp: "Experiencia", nav_edu: "Formación", nav_stack: "Stack", nav_contact: "Contacto",
    hero_loc: "Sorocaba, São Paulo, Brasil",
    hero_role: "Desarrollador de Software | Pasante de Redes e Infraestructura",
    hero_sum: "Estudiante de Análisis y Desarrollo de Sistemas en Fatec Sorocaba, uniendo ingeniería de software (Kotlin, Java, C#, SQL, Web) con experiencia práctica en redes, infraestructura y NOC.",
    cta_cv: "Descargar currículum (PDF)", cta_projects: "Ver proyectos",
    about_p: "Trabajar en redes y soporte me enseñó cómo se comporta el software en producción. Eso cambia cómo escribo código: más resiliente, seguro y fácil de mantener.",
    ab1_t: "Desarrollo de software", ab1_d: "Aplicaciones de escritorio, móviles y web, con foco en buenas prácticas, modelado de datos y organización del código.",
    ab2_t: "Infraestructura, redes y NOC", ab2_d: "Active Directory, DHCP, diagnóstico de conectividad, VPN, monitoreo y soporte técnico avanzado.",
    ab3_t: "Seguridad y gobernanza", ab3_d: "Segmentación de red (VLAN), análisis de riesgos, pentest y LGPD, vistos en estudios y proyectos académicos.",
    p1: "App Android nativa de nutrición y rutina alimentaria: base TBCA sin conexión, calculadoras Harris-Benedict y Mifflin-St Jeor, búsqueda de nutricionistas por ubicación, chat con Firebase y plan alimentario en PDF.",
    p2: "Sistemas en Java con POO y MVC: control de estado en la interfaz (GameShop) y reservas de hotel con Java Swing y Oracle Database.",
    p3: "Estudios de arquitectura de software, incluido un motor de order book de baja latencia en C (tablas hash, colas de prioridad, alineación de caché y pools de memoria).",
    p4: "Política de seguridad (PTI), plan de análisis de riesgos y pentest, aplicando las directrices de la LGPD.",
    cat_arch: "Arquitectura", cat_sec: "Seguridad", repo: "Ver repositorio", now: "actual",
    e1_t: "Soporte y Gestión de Redes (NOC Nivel 2)", e1_d: "Monitoreo de la Infovia de Sorocaba, gestión de usuarios en Active Directory, DHCP, diagnóstico de conectividad y visitas técnicas.",
    e2_t: "Soporte y Mantenimiento de TI (Nivel 3)", e2_d: "Mantenimiento de hardware (equipos, notebooks, impresoras, estabilizadores) y estandarización de Windows y Linux (Zorin OS).",
    edu1: "Análisis y Desarrollo de Sistemas (2025-2027)", edu2: "Bachillerato y Técnico en Mecánica (2022-2024)",
    st1: "Lenguajes", st2: "Frameworks y bases de datos", st3: "Infraestructura y redes", st4: "Prácticas y herramientas",
    copy_email: "Copiar correo", copied: "Correo copiado.", copy_fail: "No se pudo copiar. Usa LinkedIn o WhatsApp."
  }
};
const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

/* localStorage pode falhar (modo privado): sempre dentro de try/catch. */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignora */ } }
};

/* ---------- Idioma (RF-5) ---------- */
let currentLang = "pt";
function setLanguage(lang) {
  if (!I18N[lang]) lang = "pt";
  currentLang = lang;
  document.documentElement.lang = HTML_LANG[lang];  // leitores de tela e SEO
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = I18N[lang][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", I18N[lang][el.dataset.i18nAria]);
  });
  document.getElementById("lang").value = lang;
  store.set("lang", lang);
}

/* ---------- Tema (RF-4): o script inline do <head> aplica o tema inicial ---------- */
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  store.set("theme", next);
}

/* ---------- Copiar e-mail (RF-3) ---------- */
async function copyEmail(btn) {
  const status = document.getElementById("copy-status");
  const email = `${btn.dataset.user}@${btn.dataset.domain}`;  // montado só em runtime
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = I18N[currentLang].copied;
  } catch {
    status.textContent = I18N[currentLang].copy_fail;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const browserLang = (navigator.language || "pt").slice(0, 2);
  setLanguage(store.get("lang") || browserLang);
  document.getElementById("lang").addEventListener("change", (e) => setLanguage(e.target.value));
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("copy-email").addEventListener("click", (e) => copyEmail(e.currentTarget));
  document.getElementById("year").textContent = new Date().getFullYear();
});
