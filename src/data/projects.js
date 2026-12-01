export const projects = [
  {
    id: 1,

    slug: "gis-dashboard",

    title: "GIS Dashboard",

    tagline: "Interactive Web Based GIS Monitoring System for Internet Infrastructure",

    description: "A map based GIS dashboard for monitoring and managing network assets specifically poles and ONTs. Built using Laravel & Inertia, React, and Leaflet, it supports region-based management, asset photos, and activity notifications.",

    role: "Fullstack Developer",

    duration: "August 2026 - October 2026",

    status: "Completed",

    github: "https://github.com/Adityammar65/dashboard-gis",

    demo: "https://dashboard-gis-roev.vercel.app",

    tech: ["React", "Vite", "Tailwind CSS", "JavaScript", "Inertia.js", "Laravel", "Leaflet.js"],

    features: [
      "Dashboard Analytics",
      "Asset Management",
      "GIS Mapping",
      "Asset Location Tracking",
      "Photo Management",
      "Search and FIltering",
      "Report Export",
      "Activity Notifications",
      "Operational Region Settings"
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Built with React and Tailwind CSS using reusable components for a modern and responsive user interface.",
      },
      {
        title: "Inertia.js",
        description:
          "Inertia.js connects the React frontend with Laravel controllers and transfers page data without requiring a separate REST API for page navigation.",
      },
      {
        title: "Backend",
        description:
          "Laravel 12 with the MVC pattern handles routing, authentication, business logic, data validation, and MySQL database operations.",
      },
      {
        title: "Map Engine",
        description:
          "Leaflet.js and React-Leaflet render interactive GIS maps, OpenStreetMap provides base map tiles, and Nominatim supports address search and geocoding.",
      },
    ],
  },

  {
    id: 3,

    slug: "garage64",

    title: "Garage64",

    tagline: "Modern Diecast E-Commerce Platform",

    description:
      "Garage64 is a modern e-commerce platform for diecast collectors built with Laravel. The application provides product management, secure authentication, shopping cart, Midtrans payment integration, order management, and sales reporting through an intuitive dashboard.",

    role: "Full Stack Developer",

    duration: "2026",

    status: "Completed",

    github: "https://github.com/Adityammar65/Garage64",

    demo: null,

    tech: ["Laravel", "Tailwind CSS", "MySQL", "Midtrans", "AJAX"],

    features: [
      "Authentication",
      "Role-Based Access",
      "Product Management",
      "Shopping Cart",
      "Checkout",
      "Midtrans Payment Gateway",
      "Sales Report",
      "Dashboard",
      "AJAX Product Search",
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Responsive interface built with Blade templates and Tailwind CSS.",
      },
      {
        title: "Backend",
        description:
          "Laravel MVC architecture handles routing, business logic, and request validation.",
      },
      {
        title: "Database",
        description:
          "MySQL database managed using Laravel Migration, Seeder, and Eloquent ORM.",
      },
      {
        title: "Payment",
        description:
          "Integrated with Midtrans Snap API for secure online payments and callback handling.",
      },
    ],
  },

  {
    id: 4,

    slug: "findsrv",

    title: "FindSrv",

    tagline: "Digital Service Marketplace",

    description:
      "FindSrv is a web-based marketplace that connects customers with service providers through a clean, responsive, and user-friendly interface.",

    role: "Full Stack Developer",

    duration: "2025",

    status: "Completed",

    github: "https://github.com/Adityammar65/FindSrv",

    demo: null,

    tech: ["CodeIgniter 4", "Bootstrap", "MySQL"],

    features: [
      "User Authentication",
      "Service Listings",
      "Provider Profiles",
      "Category Filtering",
      "Search Functionality",
      "Responsive Design",
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Bootstrap provides a responsive and consistent user interface.",
      },
      {
        title: "Backend",
        description:
          "CodeIgniter 4 MVC architecture separates presentation, logic, and data layers.",
      },
      {
        title: "Database",
        description:
          "MySQL stores users, services, categories, and marketplace transactions.",
      },
      {
        title: "Application Flow",
        description:
          "Users browse services, search by category, and interact with registered providers.",
      },
    ],
  },

  {
    id: 5,

    slug: "filmku",

    title: "FilmKu",

    tagline: "Movie Recommendation Application",

    description:
      "FilmKu is a movie recommendation application built with Streamlit and Supabase, allowing users to discover, browse, and manage their favorite movies through a simple web interface.",

    role: "Frontend Developer",

    duration: "2025",

    status: "Completed",

    github: "https://github.com/Adityammar65/FilmKu",

    demo: null,

    tech: ["Python", "Streamlit", "Supabase"],

    features: [
      "Movie Recommendation",
      "Movie Search",
      "Favorites",
      "Supabase Integration",
      "Responsive Dashboard",
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Built with Streamlit for rapid development of interactive web applications.",
      },
      {
        title: "Backend",
        description:
          "Supabase provides authentication, database services, and cloud storage.",
      },
      {
        title: "Recommendation",
        description:
          "Movie recommendations are generated based on predefined datasets and user interactions.",
      },
      {
        title: "Database",
        description:
          "Supabase PostgreSQL stores movie information and user preferences.",
      },
    ],
  },
];
