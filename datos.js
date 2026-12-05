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
  ubicacion: "Lima, Perú",
  disponibilidad: "Disponible para proyectos y oportunidades laborales",
  foto: "",                 // ej. "recursos/foto.jpg" (deja "" para mostrar tus iniciales)
  cvPdf: "",                // ej. "recursos/cv.pdf"  (deja "" para ocultar el botón)

  sobreMi: [
    "Estudio 5.º ciclo de Ingeniería de Sistemas de Información en la UPC. Me apasiona la ciberseguridad, sobre todo el pentesting ofensivo y el red team.",
    "Me gusta desarrollar herramientas de seguridad y crear soluciones con IA para problemas reales, como MailSentry, un detector de phishing y antivirus para empresas con su propia app Android. Programo en Python, C++ y JavaScript, con interés en el diseño UX/UI.",
    "Busco nuevos retos en ciberseguridad, desarrollo de software y automatización de procesos."
  ],

  habilidades: [
    { grupo: "Seguridad ofensiva", items: ["Pentesting web", "Reconocimiento y OSINT", "Nmap", "Burp Suite", "Metasploit", "Kali Linux"] },
    { grupo: "Seguridad defensiva", items: ["Análisis de phishing", "Smishing y quishing", "Cabeceras de correo", "SPF / DKIM / DMARC", "Análisis de malware (VirusTotal)"] },
    { grupo: "Desarrollo", items: ["Python", "C++", "JavaScript", "HTML", "CSS", "SQL", "Flask", "Node.js", "Express", "Kotlin", "Git"] },
    { grupo: "IA y automatización", items: ["scikit-learn", "Integración de modelos de IA", "Desarrollo asistido por IA"] },
    { grupo: "Diseño e idiomas", items: ["UX/UI", "Interfaces web y móviles", "Español (nativo)", "Inglés (B1)"] }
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
  enCurso: [{ nombre: "eJPTv2", entidad: "INE Security", imagen: "recursos/logo-ejpt.svg" }],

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
      nombre: "MailSentry Mobile",
      descripcion: "App gratuita de seguridad para el celular, al estilo Truecaller + antivirus: identifica cada llamada desconocida con una ficha sobre la pantalla (país, operador, tipo de línea y riesgo) y silencia el Wangiri; revisa cada SMS y WhatsApp al llegar para detectar smishing, escanea códigos QR falsos (quishing) y descubre APK disfrazados de comprobantes. Incluye una IA que corre dentro del celular, sin cuenta, sin anuncios y sin subir datos.",
      tecnologias: ["Kotlin", "Jetpack Compose", "CallScreeningService", "Room", "libphonenumber", "IA en el dispositivo"],
      codigo: "https://github.com/H4nn-sz/mailsentry/tree/main/movil",
      demo: "https://h4nn-sz.github.io/mailsentry/#personal",
      imagen: "recursos/mailsentry-movil.png",
      captura: true
    },
    {
      nombre: "OFFSZN",
      descripcion: "Plataforma web para creadores musicales con más de 600 usuarios registrados: tienda, licencias digitales y automatización de publicaciones. Backend con Express, autenticación JWT, base de datos en Supabase, pagos con Mercado Pago y PayPal y activación de licencias con firma Ed25519.",
      tecnologias: ["JavaScript", "Node.js", "Express", "SQL", "Supabase", "JWT", "Ed25519"],
      demo: "https://offszn.lat/",
      imagen: "recursos/logo-offszn.webp",
      marca: true
    },
    {
      nombre: "Plugins de Audio",
      descripcion: "Plugins VST3 para productores y cantantes, varios con inteligencia artificial, que se venden y activan con licencias de OFFSZN.",
      tecnologias: ["C++", "JUCE", "VST3", "Audio DSP", "IA", "Licencias Ed25519"],
      plugins: [
        { nombre: "Cassette", imagen: "recursos/plugin-cassette.webp",
          descripcion: "Cinta lo-fi y espacio: wobble, ruido, crush, crackle de vinilo y reverb para voces y beats.",
          demo: "https://offszn.lat/plugins/cassette", codigo: "https://github.com/H4nn-sz/cassette-plugin" },
        { nombre: "ORB", imagen: "recursos/plugin-orb.webp",
          descripcion: "Plugin con dos modelos de IA: Astra construye el sonido que describes y CLYRA arma la cadena de efectos.",
          demo: "https://offszn.lat/plugins/orb" },
        { nombre: "Omni", imagen: "recursos/plugin-omni.webp",
          descripcion: "Mastering todo en uno con modos Beat, Master y Reference Match.",
          demo: "https://offszn.lat/plugins/omni", codigo: "https://github.com/H4nn-sz/omni-plugin-releases", etiquetaCodigo: "Descargas ↗" },
        { nombre: "CLYRA", imagen: "recursos/plugin-clyra.webp",
          descripcion: "Lee tus plugins, arma la cadena de efectos que cada sonido pide y mueve sus perillas con valores reales.",
          demo: "https://offszn.lat/plugins/clyra" },
        { nombre: "SYNORA", imagen: "recursos/plugin-synora.webp",
          descripcion: "Convierte capturas de piano roll y loops de audio en MIDI, y crea melodías, acordes y bajos por género.",
          demo: "https://offszn.lat/plugins/synora" }
      ]
    }
    // Agrega más proyectos copiando el bloque de arriba:
    // { nombre: "...", descripcion: "...", tecnologias: ["..."], codigo: "https://github.com/...", demo: "" }
  ],

  // Experiencia laboral, prácticas o voluntariados (del más reciente al más antiguo), ej.:
  // { puesto: "...", lugar: "...", periodo: "2026 – actualidad", logros: ["..."] }
  experiencia: [],

  formacion: [
    { titulo: "Ingeniería de Sistemas de Información", lugar: "Universidad Peruana de Ciencias Aplicadas (UPC) · 5.º ciclo", periodo: "2025 – actualidad" }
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
    linkedin: "https://www.linkedin.com/in/giancarlogarcia-92a48836a",
    github: "https://github.com/H4nn-sz",
    tryhackme: "",           // perfiles de CTF (opcionales)
    hackthebox: ""
  }
};
