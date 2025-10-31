import type{ About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Tecnologías",
  lastName: "Bajan",
  name: "Tecnologías Bajan",
  role: "Desarrollo Web y Soluciones Digitales",
  avatar: "/images/avatar.jpg",
  email: "contacto@tecnologiasbajan.com",
  location: "America/Monterrey", // Tamaulipas, Mexico timezone
  languages: ["Español", "English"],
};

const newsletter: Newsletter = {
  display: true,
  title: <>Suscríbete al Newsletter de {person.firstName}</>,
  description: <>Novedades sobre tecnología, desarrollo web y transformación digital</>,
};

const social: Social = [
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/company/tecnologias-bajan/",
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/tecnologias-bajan",
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Inicio",
  title: `${person.name} - Desarrollo Web Profesional`,
  description: "Soluciones digitales profesionales en Tamaulipas, México. Especialistas en desarrollo web, e-commerce y sistemas corporativos.",
  headline: <>Transformamos ideas en soluciones digitales</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center" key="featured-row">
        <strong className="ml-4" key="featured-title">Proyecto Destacado</strong>
        <Line background="brand-alpha-strong" vert height="20" key="featured-line" />
        <Text marginRight="4" onBackground="brand-medium" key="featured-text">
          Ver caso de éxito
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      Somos Tecnologías Bajan, tu socio en transformación digital en Tamaulipas, México.
      <br />
      Creamos sitios web, tiendas online y sistemas corporativos que impulsan tu negocio.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "Nosotros",
  title: `Acerca de – ${person.name}`,
  description: `Conoce a ${person.name}, especialistas en desarrollo web ubicados en Tamaulipas, México`,
  tableOfContent: {
    display: true,
    subItems: true,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/tecnologias-bajan",
  },
  intro: {
    display: true,
    title: "Quiénes Somos",
    description: (
      <>
        Tecnologías Bajan es una empresa de desarrollo web con sede en Tamaulipas, México, 
        especializada en crear soluciones digitales que transforman negocios. Desde sitios web 
        básicos hasta sistemas corporativos complejos, ofrecemos servicios integrales adaptados 
        a las necesidades de cada cliente.
      </>
    ),
  },
  work: {
    display: true,
    title: "Nuestros Servicios",
    experiences: [
      {
        company: "Básico",
        timeframe: "Sitios Web Esenciales",
        role: "Presencia Digital Profesional",
        achievements: [
          <span key="basico-1">Diseño responsive adaptable a todos los dispositivos</span>,
          <span key="basico-2">Formulario de contacto funcional</span>,
          <span key="basico-3">SEO básico optimizado para motores de búsqueda</span>,
          <span key="basico-4">Instalación en hosting y certificado SSL incluido</span>,
          <span key="basico-5">Capacitación breve para gestión del sitio</span>,
        ],
        images: [],
      },
      {
        company: "Profesional",
        timeframe: "Sitios Web Avanzados",
        role: "Experiencia Digital Completa",
        achievements: [
          <span key="prof-1">Diseño personalizado acorde a tu marca</span>,
          <span key="prof-2">Optimización SEO avanzada</span>,
          <span key="prof-3">Integración con redes sociales</span>,
          <span key="prof-4">Sistema de blog integrado</span>,
          <span key="prof-5">Google Analytics configurado</span>,
          <span key="prof-6">Soporte técnico continuo</span>,
        ],
        images: [],
      },
      {
        company: "E-commerce/Avanzado",
        timeframe: "Tiendas Online",
        role: "Comercio Electrónico Profesional",
        achievements: [
          <span key="ecom-1">Tienda online completa y funcional</span>,
          <span key="ecom-2">Panel de administración intuitivo</span>,
          <span key="ecom-3">Integración de pasarelas de pago seguras</span>,
          <span key="ecom-4">Sistema de gestión de productos e inventario</span>,
          <span key="ecom-5">Seguridad avanzada y cumplimiento normativo</span>,
          <span key="ecom-6">Automatizaciones para eficiencia operativa</span>,
        ],
        images: [],
      },
      {
        company: "Corporativo/Premium",
        timeframe: "Soluciones Empresariales",
        role: "Sistemas a Medida",
        achievements: [
          <span key="corp-1">Diseño UI/UX profesional y estratégico</span>,
          <span key="corp-2">Desarrollo backend robusto y escalable</span>,
          <span key="corp-3">Automatizaciones empresariales personalizadas</span>,
          <span key="corp-4">SEO avanzado y estrategia digital</span>,
          <span key="corp-5">Plan de mantenimiento continuo</span>,
          <span key="corp-6">Soporte técnico mensual prioritario</span>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: false,
    title: "Estudios",
    institutions: [],
  },
  technical: {
    display: true,
    title: "Tecnologías que Dominamos",
    skills: [
      {
        title: "Frontend Moderno",
        description: (
          <>Desarrollo con las últimas tecnologías: React, Next.js, y diseño responsive.</>
        ),
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
        ],
        images: [],
      },
      {
        title: "Backend y Bases de Datos",
        description: (
          <>Sistemas robustos con Node.js, PHP y gestión de bases de datos SQL y NoSQL.</>
        ),
        tags: [
          {
            name: "Node.js",
            icon: "nodejs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        images: [],
      },
      {
        title: "E-commerce y CMS",
        description: (
          <>Especialistas en WooCommerce, Shopify y sistemas de gestión de contenido.</>
        ),
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Artículos sobre tecnología y desarrollo web",
  description: `Últimas publicaciones de ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Proyectos",
  title: `Portafolio – ${person.name}`,
  description: `Proyectos realizados por ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Galería",
  title: `Galería de proyectos – ${person.name}`,
  description: `Muestra visual de trabajos realizados por ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "Proyecto web",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "Desarrollo móvil",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "E-commerce",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "Diseño UI/UX",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };