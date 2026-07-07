export type Locale = "es" | "en";

export const dictionaries = {
  es: {
    nav: {
      about: "Sobre mí",
      fixedgap: "FixedGap",
      experience: "Experiencia",
      achievements: "Logros",
      education: "Formación",
      skills: "Skills",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "Ingeniería Informática + ADE · UCM",
      title: "Construyo cosas en la intersección de ingeniería y negocio.",
      subtitle:
        "Cofundador de FixedGap, healthtech de monitorización post-ictus. 2º puesto mundial en Harvard Health Systems Innovation Lab. Actualmente dedicado full-time a convertir eso en un producto validado clínicamente.",
      badge: "🏆 2º puesto mundial — Harvard HSIL Demo Day, Boston 2026",
      ctaPrimary: "Ver FixedGap",
      ctaSecondary: "Sobre mí",
      location: "Madrid, España",
    },
    about: {
      label: "Sobre mí",
      title: "De la teoría al hospital",
      paragraphs: [
        "Estudio el doble grado en Ingeniería Informática y Administración y Dirección de Empresas en la Universidad Complutense de Madrid — la combinación exacta que necesito para construir producto y empresa a la vez, sin depender de nadie para ninguna de las dos partes.",
        "El próximo curso académico completo lo paso en Trinity College Dublin, como parte de mi programa de intercambio, ampliando tanto la formación técnica como la visión internacional.",
        "Ahora mismo mi prioridad número uno es FixedGap. Le dedico jornada completa como cofundador, aportando tanto ingeniería como estrategia de negocio — la ventaja de tener ambos perfiles en una sola persona.",
        "Antes de esto, trabajé como auditor en ruta para LaLiga, la Liga de Fútbol Profesional española, una experiencia que me dio disciplina operativa y trato directo con estructuras grandes y procesos reglados.",
      ],
      cards: [
        {
          title: "UCM",
          detail: "Ingeniería Informática + ADE",
          meta: "Doble grado",
        },
        {
          title: "Trinity College Dublin",
          detail: "Año de intercambio completo",
          meta: "Próximo curso",
        },
        {
          title: "FixedGap",
          detail: "Cofundador — full time",
          meta: "Foco actual",
        },
      ],
    },
    fixedgapTeaser: {
      label: "Proyecto ancla",
      title: "FixedGap",
      tagline:
        "Monitorización post-ictus mediante visión artificial por webcam — sin hardware, sin wearables.",
      description:
        "Los pacientes de ictus se recuperan en casa entre visitas clínicas, un periodo donde el clínico apenas tiene visibilidad objetiva. FixedGap cierra ese hueco con sesiones cortas por webcam que generan datos de movimiento estructurados para el equipo clínico.",
      stats: [
        { value: "2º", label: "puesto mundial · Harvard HSIL" },
        { value: "1", label: "piloto clínico en marcha" },
        { value: "5", label: "cofundadores" },
      ],
      cta: "Ver el proyecto completo",
    },
    experience: {
      label: "Experiencia",
      title: "Dónde he trabajado",
      items: [
        {
          role: "Cofundador",
          org: "FixedGap",
          period: "2025 — Actualidad",
          description:
            "Estrategia, go-to-market, narrativa de producto y comunicación. Responsable del posicionamiento de mercado, el modelo de negocio y la narrativa ante inversores, además de apoyo técnico transversal.",
          tags: ["Estrategia", "GTM", "Producto", "Fundraising narrative"],
        },
        {
          role: "Auditor en ruta",
          org: "LaLiga (Liga de Fútbol Profesional)",
          period: "Anterior",
          description:
            "Auditoría en ruta para la patronal del fútbol profesional español, con trato directo con estadios, clubes y procesos operativos reglados a nivel nacional.",
          tags: ["Auditoría", "Operaciones", "Trato con clientes"],
        },
      ],
    },
    achievements: {
      label: "Logros",
      title: "Hackathons ganados",
      items: [
        {
          title: "Harvard Health Systems Innovation Lab",
          org: "Harvard T.H. Chan School of Public Health × UCM",
          result: "2º puesto mundial — Demo Day, Boston 2026",
          description:
            "Proceso de selección completo: Madrid Hub Winners → Top 120 → Top 60 → Top 30 → Top 20 finalistas mundiales → 2º puesto en la gran final de Boston. El origen de FixedGap como empresa, no solo como proyecto.",
        },
        {
          title: "Hackathon Cursor AI",
          org: "Cursor AI × IE University",
          result: "Ganador",
          description:
            "Hackathon centrado en desarrollo asistido por IA, organizado junto a IE University.",
        },
      ],
    },
    education: {
      label: "Formación",
      title: "Estudios y certificaciones",
      degree: {
        title: "Ingeniería Informática + ADE",
        org: "Universidad Complutense de Madrid",
        detail: "Doble grado en curso",
      },
      exchange: {
        title: "Programa de intercambio",
        org: "Trinity College Dublin",
        detail: "Año académico completo (próximo curso)",
      },
      certifications: [
        { title: "Cambridge English B2 (First)", org: "Cambridge Assessment English" },
        { title: "C1.3 — Advanced Alto", org: "Certificación universitaria de inglés" },
        { title: "IA aplicada: Agentes de IA", org: "Big School" },
        { title: "Automatización de flujos con IA", org: "Curso especializado" },
      ],
    },
    skills: {
      label: "Skills",
      title: "Con qué trabajo",
      groups: [
        {
          title: "Ingeniería",
          items: ["Python", "Computer Vision / MediaPipe", "Arquitectura de producto", "AWS", "Bases de datos"],
        },
        {
          title: "IA aplicada",
          items: ["Agentes de IA", "Automatización de flujos", "Prompt engineering"],
        },
        {
          title: "Negocio",
          items: ["Estrategia y GTM", "Narrativa de inversión", "Modelo de negocio", "Regulatorio (fundamentos)"],
        },
        {
          title: "Idiomas",
          items: ["Español (nativo)", "Inglés — C1.3 Advanced Alto"],
        },
      ],
    },
    contact: {
      label: "Contacto",
      title: "Hablemos",
      description:
        "Abierto a conversaciones sobre healthtech, inversión, colaboraciones técnicas o simplemente para conectar.",
      email: "Escríbeme",
      linkedin: "LinkedIn",
      location: "Madrid, España",
    },
    fixedgapPage: {
      back: "← Volver al portfolio",
      eyebrow: "Healthtech · Computer Vision · Post-ictus",
      title: "FixedGap",
      tagline:
        "Monitorización post-ictus mediante visión artificial por webcam. Sin hardware, sin wearables — solo un navegador.",
      badge: "🏆 2º puesto mundial — Harvard HSIL Demo Day, Boston 2026",
      role: "Mi rol: Cofundador — Estrategia, Go-To-Market, narrativa de producto y comunicación",
      sections: {
        problem: {
          label: "El problema",
          title: "La recuperación ocurre en el hueco entre visitas",
          body: "Los pacientes de ictus se recuperan mayoritariamente en casa entre citas clínicas, pero los clínicos tienen visibilidad objetiva muy limitada de cómo evoluciona el movimiento durante ese periodo crítico. La recuperación sucede en el «fixed gap» entre visitas — y ese hueco es exactamente lo que da nombre a la empresa.",
        },
        solution: {
          label: "La solución",
          title: "Sesiones cortas por webcam, datos estructurados",
          body: "Sesiones breves basadas en webcam que capturan el movimiento del miembro superior y generan datos de monitorización estructurados para el equipo clínico. No hace falta hardware ni wearables — solo un navegador estándar.",
        },
        how: {
          label: "Cómo funciona",
          title: "Flujo de producto",
          patient: {
            title: "Lado paciente",
            steps: [
              "Accede a una sesión basada en navegador (sin descargar ninguna app)",
              "La webcam captura una tarea corta de movimiento del miembro superior",
              "La visión artificial extrae los puntos de referencia del movimiento en tiempo real",
              "La sesión termina con un control de calidad",
            ],
          },
          clinician: {
            title: "Lado clínico",
            steps: [
              "Accede a un dashboard de seguimiento",
              "Visualiza métricas de movimiento estructuradas (rango de movimiento, velocidad, suavidad, simetría)",
              "Observa tendencias de recuperación a lo largo de varias sesiones",
              "Usa los datos para informar las conversaciones de seguimiento",
            ],
          },
          tech: {
            title: "Base técnica",
            items: [
              "Visión artificial: MediaPipe / modelos de tracking propios para el miembro superior",
              "100% en navegador, sin instalación",
              "Privacidad por diseño: no se almacena vídeo en bruto por defecto",
              "Infraestructura cloud en AWS",
            ],
          },
        },
        timeline: {
          label: "Trayectoria",
          title: "De hackathon a piloto clínico",
          items: [
            {
              phase: "Origen",
              title: "Nace la idea",
              body: "El proyecto nace durante un proceso de hackathon / venture-building, como respuesta al hueco de visibilidad clínica en la recuperación post-ictus.",
            },
              {
              phase: "Pivote",
              title: "Harvard HSIL — decisiones estratégicas clave",
              body: "Durante el programa Harvard Health Systems Innovation Lab en la T.H. Chan School of Public Health: de hardware a software-only, de alcance neurológico amplio a post-ictus de miembro superior, y de proyecto de demo a pregunta real de empresa.",
            },
            {
              phase: "Validación",
              title: "Selección mundial de Harvard HSIL",
              body: "Madrid Hub Winners → Top 120 → Top 60 → Top 30 → Top 20 finalistas mundiales → 2º puesto en el Demo Day de Boston 2026.",
            },
            {
              phase: "Piloto clínico",
              title: "Hospital Gregorio Marañón (Madrid)",
              body: "Fase de definición del alcance del piloto y preparación de la vía regulatoria, con el objetivo de validar si la monitorización por webcam genera datos útiles, fiables y clínicamente comprensibles para el seguimiento post-ictus.",
            },
          ],
        },
        team: {
          label: "Equipo",
          title: "5 cofundadores",
          members: [
            { name: "Álvaro Gil Arjona", role: "Estrategia, Go-To-Market, narrativa de producto y comunicación" },
            { name: "Luis Molina Salvador", role: "Estrategia, fundraising, partnerships y ejecución" },
            { name: "Mateo Pérez Guzmán", role: "Ingeniería de producto y desarrollo técnico" },
            { name: "Marco García López", role: "Computer vision e implementación técnica" },
            { name: "Helene Weinberg", role: "Traducción clínica y biomédica" },
          ],
        },
        positioning: {
          label: "Posicionamiento",
          title: "Qué es y qué no es",
          isTitle: "Es",
          is: [
            "Plataforma de apoyo a la monitorización de la recuperación post-ictus",
            "Software-only, basado en webcam",
            "Datos de tendencia orientados al clínico",
          ],
          isNotTitle: "No es",
          isNot: [
            "Una herramienta de diagnóstico",
            "Un sistema de recomendación de tratamiento",
            "Una plataforma de ejercicios de rehabilitación",
          ],
        },
        status: {
          label: "Estado actual",
          title: "Julio 2026",
          is: [
            "MVP / demostrador funcionando",
            "Validación Harvard HSIL — 2º puesto mundial",
            "Primer piloto clínico en marcha (Gregorio Marañón)",
            "Hoja de ruta de 12-15 meses hacia Seed-readiness",
          ],
          isNot: [
            "Producto clínicamente validado (todavía)",
            "Dispositivo médico con marcado CE",
            "Producto comercial con clientes",
          ],
        },
      },
    },
    footer: {
      built: "Diseñado y construido por Álvaro Gil Arjona",
    },
  },
  en: {
    nav: {
      about: "About",
      fixedgap: "FixedGap",
      experience: "Experience",
      achievements: "Achievements",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Computer Engineering + Business Admin · UCM",
      title: "I build things at the intersection of engineering and business.",
      subtitle:
        "Cofounder of FixedGap, a post-stroke monitoring healthtech. 2nd place worldwide at Harvard Health Systems Innovation Lab. Currently full-time on turning that into a clinically validated product.",
      badge: "🏆 2nd place worldwide — Harvard HSIL Demo Day, Boston 2026",
      ctaPrimary: "See FixedGap",
      ctaSecondary: "About me",
      location: "Madrid, Spain",
    },
    about: {
      label: "About me",
      title: "From theory to the hospital",
      paragraphs: [
        "I'm studying a double degree in Computer Engineering and Business Administration at Universidad Complutense de Madrid — the exact combination I need to build both product and company at once, without depending on anyone else for either half.",
        "Next academic year I'll spend a full year at Trinity College Dublin as part of my exchange program, broadening both my technical training and my international perspective.",
        "Right now my number one priority is FixedGap. I work on it full-time as a cofounder, bringing both engineering and business strategy — the advantage of having both profiles in one person.",
        "Before this, I worked as a traveling auditor for LaLiga, Spain's professional football league, an experience that gave me operational discipline and direct exposure to large, regulated structures.",
      ],
      cards: [
        {
          title: "UCM",
          detail: "Computer Engineering + Business Admin",
          meta: "Double degree",
        },
        {
          title: "Trinity College Dublin",
          detail: "Full year exchange",
          meta: "Next academic year",
        },
        {
          title: "FixedGap",
          detail: "Cofounder — full time",
          meta: "Current focus",
        },
      ],
    },
    fixedgapTeaser: {
      label: "Flagship project",
      title: "FixedGap",
      tagline:
        "Post-stroke monitoring through webcam-based computer vision — no hardware, no wearables.",
      description:
        "Stroke patients recover mostly at home between clinical visits, a period where clinicians have little objective visibility. FixedGap closes that gap with short webcam sessions that generate structured movement data for the clinical team.",
      stats: [
        { value: "2nd", label: "worldwide · Harvard HSIL" },
        { value: "1", label: "clinical pilot underway" },
        { value: "5", label: "cofounders" },
      ],
      cta: "See the full project",
    },
    experience: {
      label: "Experience",
      title: "Where I've worked",
      items: [
        {
          role: "Cofounder",
          org: "FixedGap",
          period: "2025 — Present",
          description:
            "Strategy, go-to-market, product narrative and communications. Responsible for market positioning, business model and investor narrative, plus cross-functional technical support.",
          tags: ["Strategy", "GTM", "Product", "Fundraising narrative"],
        },
        {
          role: "Traveling auditor",
          org: "LaLiga (Spanish Professional Football League)",
          period: "Prior",
          description:
            "On-site auditing for Spain's professional football governing body, working directly with stadiums, clubs, and nationally regulated operational processes.",
          tags: ["Auditing", "Operations", "Client-facing"],
        },
      ],
    },
    achievements: {
      label: "Achievements",
      title: "Hackathons won",
      items: [
        {
          title: "Harvard Health Systems Innovation Lab",
          org: "Harvard T.H. Chan School of Public Health × UCM",
          result: "2nd place worldwide — Demo Day, Boston 2026",
          description:
            "Full selection process: Madrid Hub Winners → Top 120 → Top 60 → Top 30 → Top 20 global finalists → 2nd place at the Boston grand final. The origin of FixedGap as a company, not just a project.",
        },
        {
          title: "Cursor AI Hackathon",
          org: "Cursor AI × IE University",
          result: "Winner",
          description:
            "Hackathon focused on AI-assisted development, organized together with IE University.",
        },
      ],
    },
    education: {
      label: "Education",
      title: "Studies and certifications",
      degree: {
        title: "Computer Engineering + Business Admin",
        org: "Universidad Complutense de Madrid",
        detail: "Double degree, in progress",
      },
      exchange: {
        title: "Exchange program",
        org: "Trinity College Dublin",
        detail: "Full academic year (upcoming)",
      },
      certifications: [
        { title: "Cambridge English B2 (First)", org: "Cambridge Assessment English" },
        { title: "C1.3 — Advanced High", org: "University English certification" },
        { title: "Applied AI: AI Agents", org: "Big School" },
        { title: "AI Workflow Automation", org: "Specialized course" },
      ],
    },
    skills: {
      label: "Skills",
      title: "What I work with",
      groups: [
        {
          title: "Engineering",
          items: ["Python", "Computer Vision / MediaPipe", "Product architecture", "AWS", "Databases"],
        },
        {
          title: "Applied AI",
          items: ["AI agents", "Workflow automation", "Prompt engineering"],
        },
        {
          title: "Business",
          items: ["Strategy & GTM", "Investor narrative", "Business modeling", "Regulatory basics"],
        },
        {
          title: "Languages",
          items: ["Spanish (native)", "English — C1.3 Advanced High"],
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's talk",
      description:
        "Open to conversations about healthtech, investment, technical collaborations, or just connecting.",
      email: "Email me",
      linkedin: "LinkedIn",
      location: "Madrid, Spain",
    },
    fixedgapPage: {
      back: "← Back to portfolio",
      eyebrow: "Healthtech · Computer Vision · Post-stroke",
      title: "FixedGap",
      tagline:
        "Post-stroke monitoring through webcam-based computer vision. No hardware, no wearables — just a browser.",
      badge: "🏆 2nd place worldwide — Harvard HSIL Demo Day, Boston 2026",
      role: "My role: Cofounder — Strategy, Go-To-Market, product narrative and communications",
      sections: {
        problem: {
          label: "The problem",
          title: "Recovery happens in the gap between visits",
          body: "Stroke patients recover mostly at home between clinical visits, but clinicians have very limited objective visibility into how movement evolves during that critical period. Recovery happens in the \"fixed gap\" between appointments — which is exactly where the company's name comes from.",
        },
        solution: {
          label: "The solution",
          title: "Short webcam sessions, structured data",
          body: "Short webcam-based sessions that capture upper-limb movement and generate structured monitoring data for the clinical team. No hardware, no wearables — just a standard browser.",
        },
        how: {
          label: "How it works",
          title: "Product flow",
          patient: {
            title: "Patient side",
            steps: [
              "Accesses a browser-based session (no app download)",
              "Webcam captures a short upper-limb movement task",
              "Computer vision extracts movement landmarks in real time",
              "Session ends with a quality check",
            ],
          },
          clinician: {
            title: "Clinician side",
            steps: [
              "Accesses a monitoring dashboard",
              "Views structured movement metrics (range of motion, speed, smoothness, symmetry)",
              "Sees recovery trends across multiple sessions",
              "Uses the data to inform follow-up conversations",
            ],
          },
          tech: {
            title: "Technical foundation",
            items: [
              "Computer vision: MediaPipe / custom tracking models for the upper limb",
              "100% browser-based, no installation",
              "Privacy by design: no raw video stored by default",
              "Cloud infrastructure on AWS",
            ],
          },
        },
        timeline: {
          label: "Journey",
          title: "From hackathon to clinical pilot",
          items: [
            {
              phase: "Origin",
              title: "The idea is born",
              body: "The project began during a hackathon / venture-building process, addressing the clinical visibility gap in post-stroke recovery.",
            },
            {
              phase: "Pivot",
              title: "Harvard HSIL — key strategic decisions",
              body: "During the Harvard Health Systems Innovation Lab program at the T.H. Chan School of Public Health: from hardware to software-only, from broad neurological scope to post-stroke upper-limb, and from demo project to a real company question.",
            },
            {
              phase: "Validation",
              title: "Harvard HSIL global selection",
              body: "Madrid Hub Winners → Top 120 → Top 60 → Top 30 → Top 20 global finalists → 2nd place at the Boston 2026 Demo Day.",
            },
            {
              phase: "Clinical pilot",
              title: "Hospital Gregorio Marañón (Madrid)",
              body: "Currently in pilot scope definition and regulatory pathway preparation, aiming to validate whether webcam-based monitoring produces useful, reliable, clinically understandable data for post-stroke follow-up.",
            },
          ],
        },
        team: {
          label: "Team",
          title: "5 cofounders",
          members: [
            { name: "Álvaro Gil Arjona", role: "Strategy, Go-To-Market, product narrative and communications" },
            { name: "Luis Molina Salvador", role: "Strategy, fundraising, partnerships and execution" },
            { name: "Mateo Pérez Guzmán", role: "Product engineering and technical development" },
            { name: "Marco García López", role: "Computer vision and technical implementation" },
            { name: "Helene Weinberg", role: "Clinical and biomedical translation" },
          ],
        },
        positioning: {
          label: "Positioning",
          title: "What it is and isn't",
          isTitle: "Is",
          is: [
            "A monitoring-support platform for post-stroke recovery",
            "Software-only, webcam-based",
            "Clinician-facing trend data",
          ],
          isNotTitle: "Isn't",
          isNot: [
            "A diagnostic tool",
            "A treatment recommendation system",
            "A rehabilitation exercise platform",
          ],
        },
        status: {
          label: "Current status",
          title: "July 2026",
          is: [
            "Working MVP / demonstrator",
            "Harvard HSIL validation — 2nd place worldwide",
            "First clinical pilot underway (Gregorio Marañón)",
            "12-15 month roadmap to Seed-readiness",
          ],
          isNot: [
            "A clinically validated product (yet)",
            "A CE-marked medical device",
            "A commercial product with customers",
          ],
        },
      },
    },
    footer: {
      built: "Designed and built by Álvaro Gil Arjona",
    },
  },
};

export type Dictionary = typeof dictionaries.es;
