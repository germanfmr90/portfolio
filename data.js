/* ==========================================================================
   data.js — TODO EL CONTENIDO DEL SITIO VIVE AQUÍ / ALL SITE CONTENT LIVES HERE
   --------------------------------------------------------------------------
   Edita solo este archivo (y la carpeta img/) para actualizar tu portafolio.
   Cada texto tiene dos versiones: { en: "...", es: "..." }.

   IMÁGENES (carpeta img/):
   - Certificados:  img/certs/<nombre>.png|jpg|webp  (sin extensión en `image`)
   - Proyectos:     img/projects/<id-del-proyecto>/<nombre>.png|jpg|webp
   Si una imagen no existe, el sitio la oculta solo (no se ve nada roto).
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------------------------------------------------------------- PERFIL */
  profile: {
    name: "German F. Monroy Rumay",
    handle: "german",                 // aparece en el prompt: german@portfolio
    location: "Medellín, Colombia",
    timeZone: "America/Bogota",
    startYear: 2017,                  // año en que empezó tu experiencia laboral
    role: {
      en: "Aspiring SOC Analyst · Junior Cybersecurity",
      es: "Aspirante a Analista SOC · Ciberseguridad Junior"
    },
    targetRole: { en: "Junior SOC Analyst", es: "Analista SOC Junior" },
    tagline: {
      en: "Training for defensive security, documenting every project.",
      es: "Formándome en seguridad defensiva, documentando cada proyecto."
    },
    heroSub: {
      en: "A SOC analyst watches a company's systems and spots attacks in time. I'm training for that role and documenting every project here.",
      es: "Un analista SOC vigila los sistemas de una empresa y detecta ataques a tiempo. Me estoy formando para ese rol y documento aquí cada proyecto."
    },
    contact: {
      email: "germanx90@gmail.com",
      linkedin: "https://www.linkedin.com/in/german-monroy-38ba6a142",
      github: "",                     // ej: "https://github.com/tu-usuario"
      cv: ""                          // ej: "cv/German-Monroy-CV.pdf"
    }
  },

  // Resumen corto (se muestra en la terminal: cat about.txt)
  about: {
    summary: {
      en: "Bilingual professional from Medellín with {years}+ years in customer-facing operations, now focused on defensive security: monitoring, investigating alerts and documenting findings.",
      es: "Profesional bilingüe de Medellín con {years}+ años en operación de cara al cliente, ahora enfocado en seguridad defensiva: monitorear, investigar alertas y documentar hallazgos."
    }
  },

  /* ------------------------------------------------------ CERTIFICACIONES */
  // image: ruta SIN extensión. Pon tu archivo en img/certs/ (png, jpg o webp).
  // verify: enlace de verificación (Credly, CompTIA, Coursera…). Vacío = no se muestra.
  certs: [
    {
      name: "CompTIA Security+",
      issuer: "CompTIA",
      date: { en: "Oct 2026", es: "Oct 2026" },
      image: "img/certs/security-plus",
      verify: "",
      plain: {
        en: "Global entry-level standard: threats, defenses and incident response.",
        es: "Estándar mundial de nivel inicial: amenazas, defensas y respuesta a incidentes."
      }
    },
    {
      name: "IBM Ethical Hacking with Open-Source Tools",
      issuer: "IBM",
      date: { en: "Sep 2025", es: "Sep 2025" },
      image: "img/certs/ibm-ethical-hacking",
      verify: "",
      plain: {
        en: "How attackers think and the open-source tools used to test systems.",
        es: "Cómo piensan los atacantes y las herramientas abiertas para probar sistemas."
      }
    },
    {
      name: "Google Cybersecurity Certificate",
      issuer: "Google",
      date: { en: "Jul 2025", es: "Jul 2025" },
      image: "img/certs/google-cybersecurity",
      verify: "",
      plain: {
        en: "Hands-on foundations: networks, Linux, security tools, incidents.",
        es: "Bases prácticas: redes, Linux, herramientas de seguridad e incidentes."
      }
    }
  ],

  /* --------------------------------------------------------------- IDIOMAS */
  languages: [
    { code: "ES", name: { en: "Spanish", es: "Español" }, label: { en: "Native", es: "Nativo" }, level: 5 },
    { code: "EN", name: { en: "English", es: "Inglés" }, label: { en: "Advanced", es: "Avanzado" }, level: 4 },
    { code: "FR", name: { en: "French", es: "Francés" }, label: { en: "Basic", es: "Básico" }, level: 2 }
  ],

  /* ------------------------------------------------------------ PROYECTOS */
  // status: "done" (terminado, tarjeta grande) | "wip" | "planned" (fila compacta)
  // images: se muestran en la galería; la primera sale grande. Clic = ampliar.
  // findings[].result: "detected" | "partial" | "missed"
  projects: [
    {
      id: "home-network-audit-nmap",
      status: "done",
      date: { en: "Dec 2026", es: "Dic 2026" },
      title: {
        en: "Home Network Asset Inventory & Risk Audit (Nmap)",
        es: "Inventario y auditoría de riesgo de red doméstica (Nmap)"
      },
      summary: {
        en: "A full asset inventory of my own home network: every connected device discovered, port-scanned and checked for known vulnerabilities.",
        es: "Un inventario completo de activos de mi propia red doméstica: cada dispositivo conectado, descubierto, escaneado y revisado contra vulnerabilidades conocidas."
      },
      highlight: {
        en: "The router runs dnsmasq from 2017, exposed to the publicly documented “DNSpooq” (CVE-2020-25681 to 25687) and “KeyTrap” (CVE-2023-50387) flaws, plus UPnP open on a non-standard port — a known remote-exploitation vector.",
        es: "El router corre una versión de dnsmasq de 2017, expuesta a las fallas públicamente documentadas “DNSpooq” (CVE-2020-25681 a 25687) y “KeyTrap” (CVE-2023-50387), además de UPnP activo en un puerto no estándar: un vector de explotación remota conocido."
      },
      gaps: {
        en: "One IoT device showed no open TCP ports; a UDP scan would be needed to fully rule out exposed services on it.",
        es: "Un dispositivo IoT no mostró puertos TCP abiertos; haría falta un escaneo UDP para descartar del todo servicios expuestos en él."
      },
      tech: ["Nmap", "Zenmap", "Kali Linux", "Vulners NSE", "CVE research"],
      images: [
        { src: "img/projects/home-network-audit-nmap/topology",
          caption: { en: "Network map: 7 devices discovered", es: "Mapa de red: 7 dispositivos descubiertos" },
          alt: { en: "Zenmap topology view of the home network", es: "Vista de topología de Zenmap de la red doméstica" } },
        { src: "img/projects/home-network-audit-nmap/router-scan",
          caption: { en: "Router: outdated dnsmasq + UPnP exposed", es: "Router: dnsmasq desactualizado + UPnP expuesto" } },
        { src: "img/projects/home-network-audit-nmap/roku-scan",
          caption: { en: "Streaming device: unauthenticated remote-control API", es: "Dispositivo de streaming: API de control remoto sin autenticación" } }
      ],
      links: { repo: "", report: "", demo: "" }
    },
    {
      id: "soc-lab-wazuh",
      status: "done",
      date: { en: "Dec 2026", es: "Dic 2026" },
      title: {
        en: "Attack & Detection Lab: Kali Linux + Wazuh SIEM",
        es: "Laboratorio de ataque y detección: Kali Linux + Wazuh SIEM"
      },
      summary: {
        en: "An isolated lab where I attacked my own test server and checked what the security monitoring system (Wazuh) detected, and what it missed.",
        es: "Un laboratorio aislado donde ataqué mi propio servidor de pruebas y revisé qué detectó el sistema de monitoreo de seguridad (Wazuh) y qué no."
      },
      highlight: {
        en: "A Nikto web scan fired ~515 level-5 alerts. Wazuh grouped them into one level-10 correlation alert (rule 31151): less noise for the analyst.",
        es: "Un escaneo web con Nikto disparó ~515 alertas de nivel 5. Wazuh las agrupó en una sola alerta de correlación de nivel 10 (regla 31151): menos ruido para el analista."
      },
      gaps: {
        en: "Missed: SQL injection and XSS looked like normal web requests and raised no alert of their own.",
        es: "No detectó: la inyección SQL y el XSS parecían peticiones web normales y no generaron alerta propia."
      },
      tech: ["Kali Linux", "Wazuh", "Nmap", "Hydra", "Nikto", "DVWA", "Ubuntu Server", "MITRE ATT&CK"],
      images: [
        { src: "img/projects/soc-lab-wazuh/topology.svg",
          caption: { en: "Lab topology: attacker, victim and SIEM", es: "Topología: atacante, víctima y SIEM" },
          alt: { en: "Diagram of the isolated lab network", es: "Diagrama de la red aislada del laboratorio" } },
        { src: "img/projects/soc-lab-wazuh/correlation.svg",
          caption: { en: "~515 alerts become one", es: "~515 alertas se vuelven una" },
          alt: { en: "Diagram of alert correlation", es: "Diagrama de correlación de alertas" } },
        // Agrega tus capturas reales (sin extensión; el sitio busca .webp, .png, .jpg):
        { src: "img/projects/soc-lab-wazuh/alert-correlation",
          caption: { en: "Dashboard: rule 31151", es: "Dashboard: regla 31151" } },
        { src: "img/projects/soc-lab-wazuh/alert-ssh",
          caption: { en: "Dashboard: SSH brute force", es: "Dashboard: fuerza bruta SSH" } },
        { src: "img/projects/soc-lab-wazuh/alert-fim",
          caption: { en: "Dashboard: file integrity", es: "Dashboard: integridad de archivos" } }
      ],
      findings: [
        {
          attack: { en: "Nmap recon", es: "Reconocimiento con Nmap" },
          saw: { en: "Apache logged Nmap's web probe (PROPFIND, “Nmap Scripting Engine”).", es: "Apache registró la sonda web de Nmap (PROPFIND, “Nmap Scripting Engine”)." },
          rule: "31101", level: "5", result: "partial"
        },
        {
          attack: { en: "SSH brute force (Hydra)", es: "Fuerza bruta SSH (Hydra)" },
          saw: { en: "Repeated “authentication failed”, then a login event when a password hit.", es: "Varios “authentication failed” y luego un evento de acceso al acertar la clave." },
          rule: "5760 → 5502", level: "5 → 3", result: "detected"
        },
        {
          attack: { en: "Web scan (Nikto)", es: "Escaneo web (Nikto)" },
          saw: { en: "Hundreds of 400 errors grouped into one correlation alert.", es: "Cientos de errores 400 agrupados en una alerta de correlación." },
          rule: "31101 → 31151", level: "5 → 10", result: "detected",
          mitre: { en: "MITRE: Reconnaissance", es: "MITRE: Reconnaissance" }
        },
        {
          attack: { en: "SQL injection / XSS", es: "Inyección SQL / XSS" },
          saw: { en: "No alert: Apache saw normal GET requests.", es: "Sin alerta: Apache los vio como peticiones GET normales." },
          rule: "—", level: "", result: "missed"
        },
        {
          attack: { en: "New account + sudo", es: "Cuenta nueva + sudo" },
          saw: { en: "Account creation visible in system logs; no specific rule seen for the sudo attempt.", es: "Creación de cuenta visible en los logs; sin regla específica para el intento de sudo." },
          rule: "—", level: "", result: "partial"
        },
        {
          attack: { en: "File changes (FIM)", es: "Cambios en archivos (FIM)" },
          saw: { en: "File created, then modified inside the watched folder.", es: "Archivo creado y luego modificado dentro de la carpeta vigilada." },
          rule: "554 → 550", level: "5 → 7", result: "detected",
          mitre: { en: "MITRE: Impact", es: "MITRE: Impact" }
        }
      ],
      links: { repo: "", report: "", demo: "" }
    }

    /* ---- PLANTILLA para otro proyecto terminado (copia, pega y edita) ----
    ,{
      id: "mi-proyecto",
      status: "done",
      date: { en: "Jan 2027", es: "Ene 2027" },
      title: { en: "Project title", es: "Título del proyecto" },
      summary: { en: "One or two plain-language sentences.", es: "Una o dos frases en lenguaje simple." },
      highlight: { en: "Key finding.", es: "Hallazgo principal." },
      gaps: { en: "What it missed / limits.", es: "Qué no detectó / límites." },
      tech: ["Tool A", "Tool B"],
      images: [ { src: "img/projects/mi-proyecto/captura1", caption: { en: "Caption", es: "Pie" } } ],
      findings: [ { attack: {en:"",es:""}, saw: {en:"",es:""}, rule: "", level: "", result: "detected" } ],
      links: { repo: "https://github.com/...", report: "", demo: "" }
    }
    ---------------------------------------------------------------------- */
  ],

  /* ----------------------------------------------------------- EXPERIENCIA */
  experience: {
    label: { en: "Hospitality · customer-facing operations", es: "Hotelería · operación de cara al cliente" },
    period: { en: "2017 – present", es: "2017 – actualidad" },
    education: { en: "B.A. in Modern Languages", es: "Licenciatura en Idiomas Modernos" },
    // Cada fila: lo que hago hoy → lo que aporta en seguridad
    transfers: [
      {
        from: { en: "Night & rotating shifts", es: "Turnos nocturnos y rotativos" },
        to: { en: "Ready for 24/7 SOC monitoring", es: "Listo para el monitoreo SOC 24/7" }
      },
      {
        from: { en: "Urgent requests under pressure", es: "Urgencias bajo presión" },
        to: { en: "Alert triage and escalation", es: "Priorización y escalamiento de alertas" }
      },
      {
        from: { en: "Daily use of systems with guest data", es: "Uso diario de sistemas con datos de huéspedes" },
        to: { en: "Care with sensitive data and access", es: "Cuidado con datos sensibles y accesos" }
      },
      {
        from: { en: "English / Spanish (French basic)", es: "Inglés / español (francés básico)" },
        to: { en: "Clear incident reports for any audience", es: "Reportes de incidentes claros para cualquier audiencia" }
      }
    ]
  },

  /* ------------------------------------------------- TEXTOS DE LA INTERFAZ */
  ui: {
    en: {
      "meta.title": "German Monroy · Cybersecurity Portfolio",
      "meta.desc": "Portfolio of German Monroy, aspiring SOC analyst. Hands-on Wazuh SIEM lab, certifications and experience.",
      "skip": "Skip to content",
      "nav.home": "Home", "nav.projects": "Projects", "nav.certs": "Certifications", "nav.experience": "Experience", "nav.contact": "Contact",
      "hero.eyebrow": "Cybersecurity portfolio · live",
      "status.title": "Status", "status.open": "Open to opportunities", "status.target": "Target role",
      "status.latest": "Latest project", "status.location": "Location", "status.time": "Local time",
      "status.done": "Completed", "status.wip": "In progress", "status.planned": "Planned",
      "kpi.years": "years in customer service", "kpi.certs": "certifications", "kpi.langs": "languages",
      "kpi.projects": "projects completed", "kpi.projectsSub": "{planned} planned",
      "term.aria": "Interactive terminal",
      "term.placeholder": "type a command…",
      "term.skipHint": "click to skip animation",
      "term.hint": "type 'help' or click a command below",
      "term.chips": "Try a command",
      "term.role": "role", "term.location": "location", "term.langs": "languages", "term.status": "status", "term.stack": "stack",
      "term.notfound": "command not found. Type 'help' to see what's available.",
      "term.nofile": "No such file. Try 'ls'.",
      "term.isdir": "Is a directory. Try 'ls projects/'.",
      "term.missing": "missing file name. Try 'ls'.",
      "term.uptime": "up since {year}: {years}+ years working with people, still running",
      "term.sudoPw": "[sudo] password for recruiter: ********",
      "term.sudoOk": "Permission granted ✔ The candidate is available for hire.",
      "term.sudoGo": "→ See the Contact section below ↓",
      "term.sudoNo": "sudo: nice try. This account has limited privileges.",
      "term.rm1": "rm: it is dangerous to operate recursively on '/'",
      "term.rm2": "Permission denied. This portfolio takes security seriously :)",
      "term.exit": "There is no escape from this portfolio, but you can scroll down ↓",
      "term.rule": "rule", "term.level": "level",
      "help.title": "Available commands",
      "help.whoami": "Short introduction",
      "help.ls": "List files (try: ls projects/)",
      "help.cat": "Read a file (try: cat experience.txt)",
      "help.lang": "Switch language (lang es / lang en)",
      "help.clear": "Clear the screen",
      "help.uptime": "How long I've been working",
      "help.tip": "Tip: Tab autocompletes and ↑ ↓ browse your history. There are a couple of hidden commands…",
      "lang.changed": "Language set to English",
      "lang.same": "Language is already English.",
      "lang.usage": "usage: lang en | lang es",
      "projects.title": "Projects",
      "projects.intro": "Hands-on labs, documented with evidence. New ones are added as I finish them.",
      "projects.key": "Key finding", "projects.gallery": "Evidence", "projects.findings": "What Wazuh detected",
      "projects.th.attack": "Attack", "projects.th.saw": "What the system showed", "projects.th.rule": "Rule · level", "projects.th.result": "Result",
      "projects.level": "level", "projects.next": "Next up",
      "res.detected": "Detected", "res.partial": "Partial", "res.missed": "Missed",
      "links.repo": "Code", "links.report": "Report", "links.demo": "Demo",
      "lb.close": "Close", "lb.open": "Enlarge",
      "certs.title": "Certifications", "certs.intro": "Click a certificate to enlarge it.",
      "certs.verify": "Verify", "certs.view": "View certificate",
      "experience.title": "Experience",
      "experience.years": "years", "experience.now": "today", "experience.matters": "What it brings to security",
      "experience.edu": "Education",
      "contact.title": "Contact",
      "contact.intro": "Open to junior SOC and security analyst roles. Let's talk.",
      "contact.soon": "Contact details coming soon.",
      "contact.tip": "Tip: type  sudo hire german  in the terminal at the top.",
      "contact.email": "Email", "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.cv": "Download CV",
      "experience.numLabel": "in customer service",
      "form.title": "Send me a message",
      "form.name": "Name", "form.email": "Your email", "form.message": "Message",
      "form.send": "Send message", "form.sending": "Sending…",
      "form.err.name": "Please enter your name.",
      "form.err.email": "Please enter a valid email.",
      "form.err.message": "Write at least 10 characters.",
      "form.sent": "Message sent ✔",
      "form.sentSub": "Thanks, {name}. Your message was sent and I'll reply to {email}.",
      "form.another": "Send another",
      "form.fail": "I couldn't send it automatically.",
      "form.mailto": "Send it from your email app instead",
      "form.note": "Your message is emailed to me directly. Nothing is stored on this site.",
      "footer.note": "Built by hand with HTML, CSS and JavaScript. No trackers, no cookies, no third-party scripts."
    },
    es: {
      "meta.title": "German Monroy · Portafolio de Ciberseguridad",
      "meta.desc": "Portafolio de German Monroy, aspirante a analista SOC. Laboratorio práctico con Wazuh SIEM, certificaciones y experiencia.",
      "skip": "Saltar al contenido",
      "nav.home": "Inicio", "nav.projects": "Proyectos", "nav.certs": "Certificaciones", "nav.experience": "Experiencia", "nav.contact": "Contacto",
      "hero.eyebrow": "Portafolio de ciberseguridad · en vivo",
      "status.title": "Estado", "status.open": "Abierto a oportunidades", "status.target": "Rol objetivo",
      "status.latest": "Último proyecto", "status.location": "Ubicación", "status.time": "Hora local",
      "status.done": "Terminado", "status.wip": "En progreso", "status.planned": "Planeado",
      "kpi.years": "años en servicio al cliente", "kpi.certs": "certificaciones", "kpi.langs": "idiomas",
      "kpi.projects": "proyectos terminados", "kpi.projectsSub": "{planned} planeados",
      "term.aria": "Terminal interactiva",
      "term.placeholder": "escribe un comando…",
      "term.skipHint": "clic para saltar la animación",
      "term.hint": "escribe 'help' o haz clic en un comando abajo",
      "term.chips": "Prueba un comando",
      "term.role": "rol", "term.location": "ubicación", "term.langs": "idiomas", "term.status": "estado", "term.stack": "tecnologías",
      "term.notfound": "comando no encontrado. Escribe 'help' para ver los disponibles.",
      "term.nofile": "No existe el archivo. Prueba 'ls'.",
      "term.isdir": "Es un directorio. Prueba 'ls projects/'.",
      "term.missing": "falta el nombre del archivo. Prueba 'ls'.",
      "term.uptime": "activo desde {year}: {years}+ años trabajando con personas, y sigo en pie",
      "term.sudoPw": "[sudo] contraseña para recruiter: ********",
      "term.sudoOk": "Permiso concedido ✔ El candidato está disponible para contratación.",
      "term.sudoGo": "→ Mira la sección de Contacto más abajo ↓",
      "term.sudoNo": "sudo: buen intento. Esta cuenta tiene privilegios limitados.",
      "term.rm1": "rm: es peligroso operar recursivamente sobre '/'",
      "term.rm2": "Permiso denegado. Este portafolio se toma la seguridad en serio :)",
      "term.exit": "No hay escapatoria de este portafolio, pero puedes bajar con el scroll ↓",
      "term.rule": "regla", "term.level": "nivel",
      "help.title": "Comandos disponibles",
      "help.whoami": "Presentación corta",
      "help.ls": "Lista archivos (prueba: ls projects/)",
      "help.cat": "Lee un archivo (prueba: cat experience.txt)",
      "help.lang": "Cambia el idioma (lang es / lang en)",
      "help.clear": "Limpia la pantalla",
      "help.uptime": "Cuánto tiempo llevo trabajando",
      "help.tip": "Consejo: Tab autocompleta y ↑ ↓ recorren tu historial. Hay un par de comandos escondidos…",
      "lang.changed": "Idioma cambiado a español",
      "lang.same": "El idioma ya está en español.",
      "lang.usage": "uso: lang en | lang es",
      "projects.title": "Proyectos",
      "projects.intro": "Laboratorios prácticos, documentados con evidencia. Agrego nuevos al terminarlos.",
      "projects.key": "Hallazgo principal", "projects.gallery": "Evidencia", "projects.findings": "Qué detectó Wazuh",
      "projects.th.attack": "Ataque", "projects.th.saw": "Qué mostró el sistema", "projects.th.rule": "Regla · nivel", "projects.th.result": "Resultado",
      "projects.level": "nivel", "projects.next": "Próximamente",
      "res.detected": "Detectado", "res.partial": "Parcial", "res.missed": "No detectado",
      "links.repo": "Código", "links.report": "Informe", "links.demo": "Demo",
      "lb.close": "Cerrar", "lb.open": "Ampliar",
      "certs.title": "Certificaciones", "certs.intro": "Haz clic en un certificado para ampliarlo.",
      "certs.verify": "Verificar", "certs.view": "Ver certificado",
      "experience.title": "Experiencia",
      "experience.years": "años", "experience.now": "hoy", "experience.matters": "Qué aporta a la seguridad",
      "experience.edu": "Educación",
      "contact.title": "Contacto",
      "contact.intro": "Abierto a roles de analista SOC y de seguridad junior. Hablemos.",
      "contact.soon": "Datos de contacto muy pronto.",
      "contact.tip": "Consejo: escribe  sudo hire german  en la terminal de arriba.",
      "contact.email": "Correo", "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.cv": "Descargar CV",
      "experience.numLabel": "en servicio al cliente",
      "form.title": "Envíame un mensaje",
      "form.name": "Nombre", "form.email": "Tu correo", "form.message": "Mensaje",
      "form.send": "Enviar mensaje", "form.sending": "Enviando…",
      "form.err.name": "Escribe tu nombre.",
      "form.err.email": "Escribe un correo válido.",
      "form.err.message": "Escribe al menos 10 caracteres.",
      "form.sent": "Mensaje enviado ✔",
      "form.sentSub": "Gracias, {name}. Tu mensaje fue enviado y te responderé a {email}.",
      "form.another": "Enviar otro",
      "form.fail": "No pude enviarlo automáticamente.",
      "form.mailto": "Envíalo desde tu app de correo",
      "form.note": "Tu mensaje me llega directo por correo. No se guarda nada en este sitio.",
      "footer.note": "Hecho a mano con HTML, CSS y JavaScript. Sin rastreadores, sin cookies, sin scripts de terceros."
    }
  }
};
