class PhraseDto {
    englishVersion: string;
    spanishVersion: string;

    constructor(englishVersion: string, spanishVersion: string) {
        this.englishVersion = englishVersion;
        this.spanishVersion = spanishVersion;
    }
}

const mapPhrases = new Map<string, PhraseDto>();

/* MENU */
mapPhrases.set("menu-toggle", new PhraseDto("Toggle menu", "Mostrar u ocultar el menú"));
mapPhrases.set("language", new PhraseDto("Ver en Español", "See in English"));

/* HOME SECTION */
mapPhrases.set("home-title", new PhraseDto("Home", "Inicio"));
mapPhrases.set("my-career", new PhraseDto("Fullstack Software Developer", "Desarrollador Fullstack de Software"));
mapPhrases.set("sm-my-cv", new PhraseDto("My CV", "Mi HdV"));
mapPhrases.set("sm-my-linkedin", new PhraseDto("My LinkedIn", "Mi LinkedIn"));
mapPhrases.set("sm-my-github", new PhraseDto("My GitHub", "Mi GitHub"));
mapPhrases.set("sm-my-bitbucket", new PhraseDto("My BitBucket", "Mi BitBucket"));

/* ABOUT SECTION */
mapPhrases.set("about-me-title", new PhraseDto("About me", "Acerca de mí"));
mapPhrases.set("about-me-paragraph-1", new PhraseDto("I am a passionate developer who has dedication and focus on analyzing situations and writing clean and well-maintained code.", "Soy un desarrollador apasionado que tiene dedicación y enfoque en analizar situaciones y escribir código limpio y bien mantenido."));
mapPhrases.set("about-me-paragraph-2", new PhraseDto("Conducted end-to-end solutions for complex web applications, spearheaded the full software development lifecycle for many projects, adhering to Agile frameworks like Scrum, and delivered impeccable code and met tight deadlines.", "Realicé soluciones de extremo a extremo para aplicaciones web complejas, encabecé todo el ciclo de vida del desarrollo de software para muchos proyectos, adhiriéndome a marcos ágiles como Scrum, y entregué un código impecable, cumpliendo a su vez con plazos ajustados."));
mapPhrases.set("about-me-skills", new PhraseDto("Tools used", "Herramientas utilizadas"));

/* PORTFOLIO SECTION */
mapPhrases.set("portfolio-title", new PhraseDto("My projects", "Mis proyectos"));
mapPhrases.set("portfolio-other-projects", new PhraseDto("Other projects", "Otros proyectos"));
mapPhrases.set("link-project", new PhraseDto("LINK TO THE PROJECT", "VER PROYECTO"));
mapPhrases.set("link-curseforge", new PhraseDto("DOWNLOAD ON CURSEFORGE", "DESCARGAR EN CURSEFORGE"));
mapPhrases.set("portfolio-streaming", new PhraseDto("Streaming and content creation", "Streaming y creación de contenido"));
mapPhrases.set("link-google-play", new PhraseDto("GET IT ON GOOGLE PLAY", "DESCARGAR EN GOOGLE PLAY"));
mapPhrases.set("link-web-app", new PhraseDto("OPEN THE WEB APP", "ABRIR LA APP WEB"));
mapPhrases.set("link-download-windows", new PhraseDto("DOWNLOAD FOR WINDOWS", "DESCARGAR PARA WINDOWS"));
mapPhrases.set("link-visit-site", new PhraseDto("VISIT THE SITE", "VISITAR EL SITIO"));
mapPhrases.set("link-frontend-code", new PhraseDto("FRONTEND CODE", "CÓDIGO DEL FRONTEND"));
mapPhrases.set("link-backend-code", new PhraseDto("BACKEND CODE", "CÓDIGO DEL BACKEND"));
mapPhrases.set("link-manual-version-code", new PhraseDto("MANUAL VERSION CODE", "CÓDIGO DE LA VERSIÓN MANUAL"));
mapPhrases.set("link-try-manual-version", new PhraseDto("TRY THE MANUAL VERSION", "PROBAR LA VERSIÓN MANUAL"));
mapPhrases.set("link-setup-page", new PhraseDto("OPEN THE SETUP PAGE", "ABRIR LA PÁGINA DE CONFIGURACIÓN"));
mapPhrases.set("portfolio-wow-addons", new PhraseDto("World of Warcraft addons", "Addons de World of Warcraft"));

mapPhrases.set("title-propositional-logic", new PhraseDto("Visual environment for learning propositional logic", "Ambiente visual para el aprendizaje de la lógica proposicional"));
mapPhrases.set("description-propositional-logic", new PhraseDto("The general objective of the project consists mainly of designing and building software with a highly visual interface, based on a playful metaphor, that allows the student to learn concepts related to propositional logic in an easier and more motivating way, in order to provide a suitable space for experimentation and conjecture.", "El objetivo general del proyecto consiste principalmente en diseñar y construir un software con una interfaz altamente visual, basado en una metáfora lúdica, que permita al estudiante aprender conceptos relacionados con la lógica proposicional de una manera más fácil y motivadora, con el fin de proporcionar un espacio adecuado para la experimentación y la conjetura."));

mapPhrases.set("title-music-player", new PhraseDto("Basic music player", "Reproductor de música básico"));
mapPhrases.set("description-music-player", new PhraseDto("Lightweight desktop music player for Windows, written in Java (Swing) with an MVC architecture. It plays MP3 files and offers a playlist with multiple selection and drag and drop, M3U/M3U8 playlist files, repeat and shuffle modes, accurate seeking on the progress bar, keyboard shortcuts and session restore. Started in 2017 and modernized in 2026 (Maven, version 2.1.0), it is released as a portable app that needs no Java install.", "Reproductor de música de escritorio liviano para Windows, escrito en Java (Swing) con arquitectura MVC. Reproduce archivos MP3 y ofrece una lista de reproducción con selección múltiple y arrastrar y soltar, archivos de lista M3U/M3U8, modos de repetición y aleatorio, búsqueda precisa en la barra de progreso, atajos de teclado y restauración de la sesión. Iniciado en 2017 y modernizado en 2026 (Maven, versión 2.1.0), se publica como app portable que no necesita instalar Java."));

mapPhrases.set("title-catholic-prayers", new PhraseDto("Catholic prayers project", "Proyecto de oraciones católicas"));
mapPhrases.set("description-catholic-prayers", new PhraseDto("This project is focused on giving a better experience to catholic people who want -or need- to make some offerings to God, through the Holy Rosary (all year long) or the Christmas Novena (December 16th to 24th). In English and Spanish, it is a native Android app on Google Play (Java, redesigned in 2026) and a PWA (React + TypeScript) that works offline and can be installed on iPhone.", "Este proyecto está enfocado en brindar una mejor experiencia a los católicos que quieran -o necesiten- hacer alguna ofrenda a Dios, a través del Santo Rosario (todo el año) o la Novena de Aguinaldos (del 16 al 24 de diciembre). En inglés y español, es una app nativa de Android en Google Play (Java, rediseñada en 2026) y una PWA (React + TypeScript) que funciona sin conexión y se puede instalar en iPhone."));

mapPhrases.set("title-basic-game", new PhraseDto("Basic 2D Game - Unity", "Juego básico en 2D - Unity"));
mapPhrases.set("description-basic-game", new PhraseDto("This is a very basic 2D video-game made with Unity. This mini-project was originally made as a commission on November 29th, 2017, but I have decided to do some little improvements, and then to upload it to this repository until April 20th, 2024.", "Se trata de un videojuego 2D muy básico realizado con Unity. Este miniproyecto fue realizado originalmente como encargo el 29 de noviembre de 2017, pero he decidido realizarle algunas pequeñas mejoras y luego subirlo a este repositorio hasta el día 20 de abril de 2024."));

mapPhrases.set("title-nfc-scan", new PhraseDto("NFC Scan module for Passport chip", "Módulo de escaneo NFC para chip de pasaporte"));
mapPhrases.set("description-nfc-scan", new PhraseDto("This module is done with the idea of implementing the passport scanning with NFC technology on Unity, and for Android devices only.", "Este módulo está realizado con la idea de implementar el escaneo de pasaportes con tecnología NFC en Unity, y solo para dispositivos Android."));

mapPhrases.set("title-stock-management", new PhraseDto("Stock Management", "Gestión de stock"));
mapPhrases.set("description-stock-management", new PhraseDto("This basic project was built on PHP using the framework Yii. This project was focused on manage the stock for a company: inputs, outputs, stock management, and kardex.", "Este proyecto básico fue desarrollado en PHP utilizando el framework Yii. Este proyecto se enfocó en gestionar el stock de una empresa: entradas, salidas, manejo de existencias y kardex."));

mapPhrases.set("title-portfolio", new PhraseDto("Web Portfolio", "Portafolio Web"));
mapPhrases.set("description-portfolio", new PhraseDto("This project is focused in showing my portfolio in a good and pretty manner. The next link contains the source code for this project -and this entire Web page, of course-.", "Este proyecto está enfocado a mostrar mi portfolio de una forma bonita y atractiva. El siguiente enlace contiene el código fuente de este proyecto (y de esta página web completa, por supuesto)."));

mapPhrases.set("title-sgsst", new PhraseDto("SG-SST prototype", "Prototipo para SG-SST"));
mapPhrases.set("description-sgsst", new PhraseDto("This prototype was developed on PHP using the framework Yii. This project was imagined to provide companies with tools with which they can fully comply with the guidelines and strict controls related to Occupational Health and Safety (SG-SST for its acronym in Spanish).", "Este prototipo fue desarrollado en PHP utilizando el framework Yii. Este proyecto fue pensado para brindar a las empresas herramientas con las que puedan cumplir a cabalidad con los lineamientos y controles estrictos relacionados con la Seguridad y Salud en el Trabajo (SG-SST)."));

mapPhrases.set("title-inpec", new PhraseDto("Stock management for Inpec", "Manejo de inventarios para el Inpec"));
mapPhrases.set("description-inpec", new PhraseDto("This project was a prototype, focused on manage and control the stock from a store in the prisons owned by the Colombian organization known as Inpec (National Penitentiary and Prison Institute). This project was developed for the company 'Sistemas Comerciales SIA Ltda'.", "Este proyecto fue un prototipo enfocado a la gestión y control de inventarios de los expendios dentro de las cárceles que son controladas por el organismo colombiano conocido como Inpec (Instituto Nacional Penitenciario y Carcelario). Este proyecto fue desarrollado para la empresa 'Sistemas Comerciales SIA Ltda'."));

mapPhrases.set("title-lcd-pin", new PhraseDto("LCD Pin", "LCD Pin"));
mapPhrases.set("description-lcd-pin", new PhraseDto("This desktop app -developed in Java- was focused on register the enrollment data of the students at a school (Liceo Campo David - LCD for its acronym in Spanish), in order to obtain a consecutive number that the parents must present to the school, along with the corresponding payment, thus confirming the student's enrollment. This project was developed for the company 'Sistemas Comerciales SIA Ltda'.", "Esta aplicación de escritorio desarrollada en Java estuvo enfocada en registrar los datos de matrícula de los alumnos del colegio Liceo Campo David (LCD), con el fin de obtener un número consecutivo que los padres de familia deben presentar al colegio, junto con el pago correspondiente, confirmando así la matrícula del alumno. Este proyecto fue desarrollado para la empresa 'Sistemas Comerciales SIA Ltda'."));

mapPhrases.set("title-lcd-questions", new PhraseDto("Cuestionario LCD", "Cuestionario LCD"));
mapPhrases.set("description-lcd-questions", new PhraseDto("This Java desktop application was built to store and print questions on the exams for the school Liceo Campo David (LCD for its acronym in Spanish). The exams were made and printed using a powerful tool called JasperReports. This project was developed for the company 'Sistemas Comerciales SIA Ltda'.", "Esta aplicación de escritorio en Java fue desarrollada para almacenar e imprimir preguntas para los exámenes del colegio Liceo Campo David (LCD). Los exámenes fueron realizados e impresos utilizando una potente herramienta llamada JasperReports. Este proyecto fue desarrollado para la empresa 'Sistemas Comerciales SIA Ltda'."));

mapPhrases.set("title-tu-conjunto", new PhraseDto("TuConjunto Project", "Proyecto TuConjunto"));
mapPhrases.set("description-tu-conjunto", new PhraseDto("This basic project was built on PHP using the framework Yii. This project was focused on help the administrators and related people with some topics related with horizontal properties and residential complexes. This project was developed for the company 'Data Global S.A'.", "Este proyecto básico fue desarrollado en PHP utilizando el framework Yii. Este proyecto estuvo enfocado en ayudar a los administradores y personas relacionadas con algunos temas relacionados con propiedades horizontales y conjuntos residenciales. Este proyecto fue desarrollado para la empresa 'Data Global S.A'."));

mapPhrases.set("title-form", new PhraseDto("Basic form example", "Ejemplo de formulario básico"));
mapPhrases.set("description-form", new PhraseDto("It was a little mockup where a person can register in a web application.", "Se trató de una pequeña maqueta donde una persona puede registrarse en una aplicación web."));

mapPhrases.set("title-fps-latency-meter", new PhraseDto("FPS & Latency Meter", "FPS & Latency Meter"));
mapPhrases.set("description-fps-latency-meter", new PhraseDto("World of Warcraft addon that shows your FPS and latency (home and world) in real time. The position, refresh interval, font and the color thresholds are configurable. I maintain it and adapt it for Retail (Midnight), Mists of Pandaria Classic, Burning Crusade Classic Anniversary, Classic Era and WoW Forever (beta).", "Addon de World of Warcraft que muestra tus FPS y tu latencia (local y de mundo) en tiempo real. La posición, el intervalo de actualización, la fuente y los umbrales de color son configurables. Lo mantengo y lo adapto para Retail (Midnight), Mists of Pandaria Classic, Burning Crusade Classic Anniversary, Classic Era y WoW Forever (beta)."));
mapPhrases.set("title-dead-ui", new PhraseDto("Dead UI", "Dead UI"));
mapPhrases.set("description-dead-ui", new PhraseDto("World of Warcraft addon that plays a sound and shows an animated banner when your character dies. It offers animation presets, a custom message with font, size, outline and color, a sound picker that supports LibSharedMedia and your own sounds, and a test mode to preview every change.", "Addon de World of Warcraft que reproduce un sonido y muestra un banner animado cuando tu personaje muere. Ofrece animaciones predefinidas, un mensaje personalizado con fuente, tamaño, contorno y color, un selector de sonidos compatible con LibSharedMedia y con tus propios sonidos, y un modo de prueba para ver cada cambio."));
mapPhrases.set("title-tacotip-mop", new PhraseDto("TacoTip for Mists of Pandaria", "TacoTip para Mists of Pandaria"));
mapPhrases.set("description-tacotip-mop", new PhraseDto("Better player tooltips for World of Warcraft: Mists of Pandaria Classic: class colors, talents and specialization, guild data, target, GearScore and item level, plus overlays on the character frame and the equipped items. Every feature is configurable and it stays lightweight. I maintain this port of the original addon by anzz1, which includes the reusable LibClassicInspector library.", "Mejores tooltips de jugadores para World of Warcraft: Mists of Pandaria Classic: colores de clase, talentos y especialización, datos de hermandad, objetivo, GearScore y nivel de objeto, además de indicadores en el marco del personaje y en los objetos equipados. Todo es configurable y se mantiene ligero. Mantengo esta adaptación del addon original de anzz1, que incluye la librería reutilizable LibClassicInspector."));

mapPhrases.set("title-canal-avuuna", new PhraseDto("Avuuna & Náiluj: channel website", "Avuuna & Náiluj: sitio web del canal"));
mapPhrases.set("description-canal-avuuna", new PhraseDto("Website of the Avuuna & Náiluj YouTube and Twitch channel, in production: official links, the YouTube videos and Twitch clips synchronized automatically, Avuuna's stories with a rich text editor and scheduled chapters, and Discord announcements of every new chapter, video and live stream. Backend in Java 25 and Spring Boot 4 (Clean Architecture) on Railway with Supabase; frontend in Vue 3 + Quasar on Vercel.", "Sitio web del canal de YouTube y Twitch Avuuna & Náiluj, en producción: enlaces oficiales, los videos de YouTube y los clips de Twitch sincronizados automáticamente, los relatos de Avuuna con editor de texto enriquecido y capítulos programados, y avisos en Discord de cada capítulo, video y directo nuevo. Backend en Java 25 y Spring Boot 4 (Arquitectura Limpia) en Railway con Supabase; frontend en Vue 3 + Quasar en Vercel."));
mapPhrases.set("title-fate-of-the-adventurers", new PhraseDto("The Fate of the Adventurers", "El destino de los aventureros"));
mapPhrases.set("description-fate-of-the-adventurers", new PhraseDto("Prize draw for Twitch streams where the four Celestials of Pandaria take turns in each round. The chosen person confirms they are present by writing in the chat, read in real time with the official Twitch API (OAuth + EventSub over WebSocket); the server keeps the timer and uses secure randomness. Hosted on Railway for several streamers, bilingual, with 153 automated tests and a manual version with no server on GitHub Pages.", "Sorteo para transmisiones de Twitch en el que los cuatro Celestiales de Pandaria se turnan en cada ronda. La persona elegida confirma su presencia escribiendo en el chat, leído en tiempo real con la API oficial de Twitch (OAuth + EventSub por WebSocket); el servidor lleva el tiempo y usa aleatoriedad segura. Alojado en Railway para varios streamers, bilingüe, con 153 pruebas automáticas y una versión manual sin servidor en GitHub Pages."));
mapPhrases.set("title-wow-chat-overlay", new PhraseDto("WoW Chat Overlay", "WoW Chat Overlay"));
mapPhrases.set("description-wow-chat-overlay", new PhraseDto("World of Warcraft–style chat for OBS: Twitch and YouTube messages are shown as WoW channels (Raid Leader, Officer, Guild, yells...), with Twitch, 7TV, BetterTTV and FrankerFaceZ emotes, subs, raids and gifts. A setup page with a live preview builds the URL for the OBS browser source. No server, no login and no build step: it runs on GitHub Pages.", "Chat con el estilo de World of Warcraft para OBS: los mensajes de Twitch y YouTube se muestran como canales de WoW (Líder de banda, Oficial, Hermandad, gritos...), con emotes de Twitch, 7TV, BetterTTV y FrankerFaceZ, suscripciones, raids y regalos. Una página de configuración con vista previa en vivo arma la URL para la fuente de navegador de OBS. Sin servidor, sin login y sin compilación: funciona en GitHub Pages."));

/* EXPERIENCE SECTION */
mapPhrases.set("experience-title", new PhraseDto("My experience", "Mi experiencia"));

mapPhrases.set("experience-8-job", new PhraseDto("Senior Developer", "Desarrollador Senior"));
mapPhrases.set("experience-8-duration", new PhraseDto("December 2024 - Present", "Diciembre 2024 - Presente"));

mapPhrases.set("experience-7-job", new PhraseDto("Unity Developer (Volunteer)", "Desarrollador Unity (Voluntariado)"));
mapPhrases.set("experience-7-duration", new PhraseDto("April 2024 - November 2024", "Abril 2024 - Noviembre 2024"));

mapPhrases.set("experience-6-job", new PhraseDto("Senior Java Web Developer", "Desarrollador Java Web Senior"));
mapPhrases.set("experience-6-duration", new PhraseDto("January 2020 - March 2023", "Enero 2020 - Marzo 2023"));

mapPhrases.set("experience-5-job", new PhraseDto("Fullstack Java Web Developer", "Desarrollador Java Web Fullstack"));
mapPhrases.set("experience-5-duration", new PhraseDto("September 2018 - December 2019", "Septiembre 2018 - Diciembre 2019"));

mapPhrases.set("experience-4-job", new PhraseDto("Java desktop Developer", "Desarrollador Java Escritorio"));
mapPhrases.set("experience-4-duration", new PhraseDto("May 2017 - June 2018", "Mayo 2017 - Junio 2018"));

mapPhrases.set("experience-3-job", new PhraseDto("PHP Web Developer", "Desarrollador PHP Web"));
mapPhrases.set("experience-3-duration", new PhraseDto("November 2016 - March 2017", "Noviembre 2016 - Marzo 2017"));

mapPhrases.set("experience-2-job", new PhraseDto("Java desktop Developer", "Desarrollador Java Escritorio"));
mapPhrases.set("experience-2-duration", new PhraseDto("January 2016 - July 2016", "Enero 2016 - Julio 2016"));

mapPhrases.set("experience-1-job", new PhraseDto("PHP Web Developer", "Desarrollador PHP Web"));
mapPhrases.set("experience-1-duration", new PhraseDto("June 2015 - July 2015", "Junio 2015 - Julio 2015"));

mapPhrases.set("remote", new PhraseDto("Remote", "Remoto"));

/* STUDIES SECTION */
mapPhrases.set("studies-title", new PhraseDto("My studies", "Mis estudios"));

mapPhrases.set("study-3-title", new PhraseDto("Information Technology Diploma", "Especialización en Tecnologías de la Información"));
mapPhrases.set("study-3-duration", new PhraseDto("April 2023 - September 2023", "Abril 2023 - Septiembre 2023"));

mapPhrases.set("study-2-title", new PhraseDto("Master’s degree in Artificial Intelligence", "Máster en Inteligencia Artificial"));
mapPhrases.set("study-2-duration", new PhraseDto("April 2020 - July 2021", "Abril 2020 - Julio 2021"));

mapPhrases.set("study-1-title", new PhraseDto("Bachelor’s degree in Systems engineering", "Grado en Ingeniería de Sistemas"));
mapPhrases.set("study-1-duration", new PhraseDto("January 2010 - September 2017", "Enero 2010 - Septiembre 2017"));

/* CONTACT SECTION */
mapPhrases.set("contact-title", new PhraseDto("Contact me", "Contáctame"));

export const enUS = "enUS";
export const esES = "esES";

export function getText(id: string, lang: string): string {
    const item = mapPhrases.get(id);
    if (!item) {
        return 'Missing location for id ' + id;
    }
    switch (lang) {
        case enUS:
            return item.englishVersion;
        case esES:
            return item.spanishVersion;
        default:
            return 'Unknown language ' + lang;
    }
}