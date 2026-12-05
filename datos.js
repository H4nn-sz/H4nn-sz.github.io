// =====================================================================
//  TU INFORMACIÓN. Edita SOLO este archivo; la página se arma sola.
//  Todo lo que dice "[COMPLETAR]" debe reemplazarse antes de publicar.
//  Si una lista queda vacía ([]), esa sección no se muestra.
// =====================================================================
window.PERFIL = {
  nombre: "Giancarlo Gadiel Garcia Chiara",
  alias: "H4nnlv",
  titulo: "Ciberseguridad · Pentesting · Desarrollo seguro",
  frase: "Ayudo a empresas a encontrar sus vulnerabilidades antes que los atacantes y construyo herramientas para protegerlas.",
  ubicacion: "Perú",
  disponibilidad: "Disponible para proyectos y oportunidades laborales",
  foto: "",                 // ej. "recursos/foto.jpg" (deja "" para mostrar tus iniciales)
  cvPdf: "",                // ej. "recursos/cv.pdf"  (deja "" para ocultar el botón)

  sobreMi: [
    "[COMPLETAR] Cuéntate en 2 o 3 frases: qué te apasiona de la ciberseguridad, en qué te estás especializando y qué tipo de problemas te gusta resolver.",
    "Combino el enfoque ofensivo (pentesting) con el desarrollo de herramientas defensivas, como MailSentry, un detector de phishing y antivirus para empresas con su propia app Android contra llamadas y mensajes de estafa."
  ],

  habilidades: [
    { grupo: "Ofensiva", items: ["Pentesting web", "Reconocimiento y OSINT", "Burp Suite", "Nmap", "Metasploit"] },
    { grupo: "Defensiva", items: ["Análisis de phishing", "Smishing y quishing", "SPF / DKIM / DMARC", "Análisis de cabeceras", "Análisis de malware", "Detección de amenazas"] },
    { grupo: "Desarrollo", items: ["Python", "Flask", "SQL", "JavaScript", "Kotlin", "Android (Jetpack Compose)", "Git"] }
  ],

  // Certificaciones obtenidas. "verificar" = enlace de Credly u otro sitio de verificación.
  certificaciones: [
    { nombre: "C3SA · Certified Cyber Security Analyst", entidad: "CyberWarFare Labs", anio: "oct. 2026", imagen: "recursos/logo-cwl.png?v=8",
      id: "C3SA-6ac8b2eaa8a9c04f32cda5b5",
      verificar: "https://labs.cyberwarfare.live/credential/achievement/6ac8b2eaa8a9c04f32cda5b5" },
    { nombre: "Linux Essentials", entidad: "Cisco Networking Academy", anio: "sept. 2026", imagen: "recursos/logo-cisco.png?v=6",
      verificar: "https://www.credly.com/badges/46fdd43d-6b9b-4d08-8fda-361c00b2b9c9" },
    { nombre: "PIT644 Ciberseguridad: Ethical Hacking (C|EH)", entidad: "Universidad Nacional de Ingeniería", anio: "jul. 2025", imagen: "recursos/logo-uni.png?v=6",
      id: "017 - 0075279",
      verificar: "https://certificados.uni.edu.pe/verificador/search.php?cert_id=cert_7028b0a5b2f718b51f29bcc9f61c824c" },
    { nombre: "PIT620 Programación en Python Básico", entidad: "Universidad Nacional de Ingeniería", anio: "jul. 2025", imagen: "recursos/logo-uni.png?v=6",
      id: "017 - 0078482",
      verificar: "https://certificados.uni.edu.pe/verificador/search.php?cert_id=cert_9494a95cfaf313fc9d5232d74cd28bdc" }
  ],
  // Certificaciones que estás preparando (se muestran como "En curso"), ej.:
  // { nombre: "eJPT", entidad: "INE Security" }
  enCurso: [],

  proyectos: [
    {
      nombre: "MailSentry",
      destacado: true,
      descripcion: "Detector de phishing y antivirus para MYPEs peruanas: motor de detección por capas (remitente, SPF/DKIM/DMARC, enlaces, contenido y adjuntos), antivirus de adjuntos con cuatro motores (Microsoft Defender, MalwareBazaar, URLhaus y VirusTotal, enviando solo la huella SHA-256), IA que aprende de las correcciones del analista, alertas en Teams, Slack o n8n, rastreo del origen de los ataques en un globo interactivo y panel con roles, auditoría y claves cifradas con DPAPI.",
      tecnologias: ["Python", "Flask", "SQLAlchemy", "scikit-learn", "Microsoft Defender", "VirusTotal API", "JavaScript", "Canvas"],
      codigo: "https://github.com/H4nn-sz/mailsentry",
      demo: "https://h4nn-sz.github.io/mailsentry/",
      imagen: "recursos/mailsentry.svg"
    },
    {
      nombre: "MailSentry Mobile (Android)",
      descripcion: "App gratuita de seguridad para el celular, al estilo Truecaller + antivirus: identifica cada llamada desconocida con una ficha sobre la pantalla (país, operador, tipo de línea y riesgo) y silencia el Wangiri; revisa cada SMS y WhatsApp al llegar para detectar smishing, escanea códigos QR falsos (quishing) y descubre APK disfrazados de comprobantes. Incluye una IA que corre dentro del celular, sin cuenta, sin anuncios y sin subir datos.",
      tecnologias: ["Kotlin", "Jetpack Compose", "CallScreeningService", "Room", "libphonenumber", "IA en el dispositivo"],
      codigo: "https://github.com/H4nn-sz/mailsentry/tree/main/movil",
      demo: "https://h4nn-sz.github.io/mailsentry/#personal",
      imagen: "recursos/mailsentry-movil.png",
      captura: true
    }
    // Agrega más proyectos copiando el bloque de arriba:
    // { nombre: "...", descripcion: "...", tecnologias: ["..."], codigo: "https://github.com/...", demo: "" }
  ],

  // Experiencia laboral, prácticas o voluntariados (del más reciente al más antiguo)
  experiencia: [
    { puesto: "[COMPLETAR] Puesto", lugar: "[COMPLETAR] Empresa", periodo: "2026 – actualidad",
      logros: ["[COMPLETAR] Qué hiciste y qué lograste (idealmente con un resultado concreto)."] }
  ],

  formacion: [
    { titulo: "Ingeniería de Sistemas", lugar: "Universidad Peruana de Ciencias Aplicadas (UPC) · 4.º ciclo", periodo: "2025 – actualidad" }
  ],

  // Servicios que ofreces a empresas
  servicios: [
    { nombre: "Pentesting", descripcion: "Pruebas de intrusión a aplicaciones web y redes para encontrar vulnerabilidades antes que los atacantes, con reporte y recomendaciones." },
    { nombre: "Auditoría de correo", descripcion: "Revisión de SPF, DKIM y DMARC, y de la exposición de tu empresa a suplantación y phishing." },
    { nombre: "MailSentry", descripcion: "Monitoreo continuo del correo de tu empresa contra phishing, fraude del CEO y adjuntos con virus, y una app para proteger los celulares del equipo contra llamadas y mensajes de estafa.", enlace: "https://h4nn-sz.github.io/mailsentry/" },
    { nombre: "Capacitación", descripcion: "Talleres prácticos para que tu equipo reconozca correos de phishing y fraudes." }
  ],

  contacto: {
    correo: "giancarlogarcia09011@gmail.com",
    whatsapp: "",            // pendiente: número de empresa (formato internacional sin "+", ej. "51999999999")
    linkedin: "",            // ej. "https://www.linkedin.com/in/tu-usuario"
    github: "https://github.com/H4nn-sz",
    tryhackme: "",           // perfiles de CTF (opcionales)
    hackthebox: ""
  }
};
