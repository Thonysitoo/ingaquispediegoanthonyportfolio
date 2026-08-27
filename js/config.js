/**
 * Portfolio Data & Global Configuration
 * Diego Anthony Inga Quispe - Full Stack, Mobile & AI-Native Engineer
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Diego Anthony Inga Quispe",
    role: "Desarrollador de Software / Full Stack, Móvil & AI-Native",
    location: "Huancayo, Perú",
    email: "pelpepe072@gmail.com",
    phone: "+51 944 229 830",
    phoneFormatted: "+51 944 229 830",
    whatsappUrl: "https://wa.me/51944229830?text=Hola%20Diego,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar.",
    github: "https://github.com/i2415907-design",
    githubUser: "i2415907-design",
    linkedin: "https://pe.linkedin.com/in/diego-anthony-inga-quispe-9894b739b",
    instagram: "https://www.instagram.com/thonnysitoo/",
    avatar: "./images/perfiluseriqda.png"
  },

  stats: [
    { target: 4, label: "Proyectos Clave", suffix: "+" },
    { target: 6, label: "Ciclos Cursados", suffix: "to" },
    { target: 15, label: "Tecnologías Dominadas", suffix: "+" },
    { target: 4, label: "Certificaciones", suffix: "" }
  ],

  projects: {
    "web-aliaga": {
      id: "web-aliaga",
      title: "Ecosistema Comercial & Admin Omnicanal",
      category: "web",
      categoryLabel: "Web & Backend",
      badge: "Laravel 12 · Gemini API · SUNAT",
      description: "Plataforma empresarial de comercio electrónico, control de inventario y facturación electrónica SUNAT con agente de Inteligencia Artificial integrado.",
      highlights: [
        "API RESTful en Laravel 12 con tiempos de respuesta < 200 ms y autenticación RBAC.",
        "Asistente IA con Function Calling conectado a 15 herramientas de consulta de base de datos en tiempo real.",
        "Emisión de comprobantes SUNAT vía NubeFact y pasarelas de pago (MercadoPago / Izipay)."
      ],
      techStack: ["Laravel 12", "PHP 8.2", "MariaDB", "Gemini API", "Tailwind CSS", "NubeFact", "MercadoPago", "Pusher"],
      cover: "./images/homepage.png",
      liveUrl: "https://inversionesaliaga.com/",
      repoUrl: null,
      type: "carousel",
      modalImages: [
        { src: "./images/homepage.png", alt: "Página Principal & Catálogo Dinámico" },
        { src: "./images/catalogo.png", alt: "Catálogo de Productos & Filtros" },
        { src: "./images/carrito.png", alt: "Carrito de Compras & Cálculo de Impuestos" },
        { src: "./images/checkout.png", alt: "Checkout & Pasarelas de Pago" },
        { src: "./images/adminpanel.png", alt: "Panel de Administración & Métricas" },
        { src: "./images/inventario.png", alt: "Gestión de Inventario & Almacén" },
        { src: "./images/pedidos.png", alt: "Control y Despacho de Pedidos" },
        { src: "./images/reportes.png", alt: "Reportes Transaccionales y SUNAT" }
      ]
    },

    "mobile-aliaga": {
      id: "mobile-aliaga",
      title: "App Móvil de Gestión Logística & Envíos",
      category: "mobile",
      categoryLabel: "Flutter Móvil",
      badge: "Flutter · BLoC · GPS Real-Time",
      description: "Aplicación móvil multiplataforma para repartidores y clientes con seguimiento en tiempo real sobre OpenStreetMap y arquitectura limpia BLoC.",
      highlights: [
        "98% de estabilidad con BLoC Pattern y GoRouter.",
        "Geolocalización activa y tracking logístico con FlutterMap.",
        "Tiempos de carga de pantalla inferiores a 1.5 segundos con sincronización Firebase FCM."
      ],
      techStack: ["Flutter", "Dart", "BLoC", "GoRouter", "FlutterMap", "Dio HTTP", "Firebase FCM", "REST API"],
      cover: "./images/homemovil.png",
      liveUrl: null,
      repoUrl: "https://github.com/i2415907-design/InversionesAliagaappMovil75-.git",
      type: "carousel",
      modalImages: [
        { src: "./images/homemovil.png", alt: "Pantalla de Inicio Móvil" },
        { src: "./images/iniciosesion.png", alt: "Autenticación Segura & Tokens" },
        { src: "./images/crearcuenta.png", alt: "Registro de Repartidores / Clientes" },
        { src: "./images/entregas.png", alt: "Panel de Envíos y Rutas Asignadas" },
        { src: "./images/entregacompletada.png", alt: "Confirmación de Entrega & Firma" },
        { src: "./images/notificaciones.png", alt: "Centro de Notificaciones Push" }
      ]
    },

    "cisco-infra": {
      id: "cisco-infra",
      title: "Infraestructura de Red & Segmentación VLAN",
      category: "network",
      categoryLabel: "Redes & Seguridad",
      badge: "Cisco · VLANs · Routing",
      description: "Diseño y simulación de infraestructura de telecomunicaciones corporativa con segmentación lógica, balanceo de carga y servidores dedicados.",
      highlights: [
        "Segmentación lógica en 3 VLANs independientes (Admin, Ventas, Almacén) con VTP Server/Client.",
        "Servidores dedicados DNS, Web y Correo corporativo con políticas de acceso.",
        "Enlace troncal redundante y conectividad serial con topología multi-router."
      ],
      techStack: ["Cisco Packet Tracer", "VLANs (802.1Q)", "VTP", "DNS/Email Server", "Access Control Lists", "Subnetting VLSM"],
      cover: "./images/cisco.png",
      liveUrl: null,
      repoUrl: null,
      type: "slides",
      slides: [
        {
          image: "./images/cisco.png",
          title: "Arquitectura y Topología General",
          content: `
            <p>Infraestructura empresarial diseñada para <strong>Inversiones Aliaga</strong>, garantizando alta disponibilidad, aislamiento por áreas funcionales y seguridad perimetral.</p>
            <div class="slide-info-box">
              <p><strong>VLAN 10:</strong> Administración (IP: 192.168.10.0/24)</p>
              <p><strong>VLAN 20:</strong> Ventas & Mostrador (IP: 192.168.20.0/24)</p>
              <p><strong>VLAN 30:</strong> Almacén & Logística Inalámbrica (IP: 192.168.30.0/24)</p>
            </div>
            <p>Se implementó protocolo <strong>VTP</strong> para propagación unificada de VLANs entre Switch Core y Switches de Acceso.</p>
          `
        },
        {
          image: null,
          title: "Servicios Dedicados y Control de Acceso (ACLs)",
          content: `
            <p>Configuración de servidores internos con resolución de nombres DNS para máxima productividad departamental:</p>
            <ul>
              <li><strong>Servidor Web Ventas:</strong> www.ventasaliaga.com</li>
              <li><strong>Servidor Web Almacén:</strong> www.almacenaliaga.com</li>
              <li><strong>Servidor Web Admin:</strong> www.adminaliaga.com (Acceso restringido)</li>
              <li><strong>Servidor de Correo Corporativo:</strong> Cuentas independientes con protocolo SMTP/POP3.</li>
            </ul>
            <p>El Router central aplica listas de control de acceso para impedir tráfico no autorizado entre ventas y administración.</p>
          `
        }
      ]
    }
  },

  certificates: [
    {
      id: "todocode-bd",
      title: "Bases de Datos Relacionales",
      issuer: "TodoCode Academy",
      year: "2024",
      image: "./images/certificado-bdTodocode.jpg",
      tags: ["SQL", "MySQL", "Modelado E-R", "Optimización"]
    },
    {
      id: "cursa-figma",
      title: "Diseño de Interfaces & UI/UX con Figma",
      issuer: "Cursa",
      year: "2024",
      image: "./images/certificado1.jpg",
      tags: ["Figma", "Design Systems", "Prototyping", "UI/UX"]
    },
    {
      id: "devfest-google",
      title: "DevFest 2024 — AI & Cloud Technologies",
      issuer: "Google Developer Groups (GDG)",
      year: "2024",
      image: "./images/devfest2024.jpg",
      tags: ["AI", "Gemini API", "Cloud", "Modern Web"]
    },
    {
      id: "scrum-fundamentals",
      title: "Scrum Fundamentals Certified (SFC™)",
      issuer: "SCRUMstudy",
      year: "2024",
      image: "./images/ScrumFundamentals.jpg",
      tags: ["Scrum", "Agile", "Sprints", "Software Quality"]
    }
  ]
};
