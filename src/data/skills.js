export const skillSlides = [
  {
    title: "Terminal & Environment",
    subtitle: "Dependency and version checks",
    checks: [
      { command: "php -v", output: "PHP 8.4.3 (cli) (built: Jan 15 2025)" },
      { command: "python --version", output: "Python 3.13.1" },
      { command: "node -v", output: "v22.13.1" },
      { command: "npm -v", output: "10.9.2" },
    ],
  },
  {
    title: "Frameworks",
    subtitle: "Frameworks and libraries I use",
    checks: [
      { command: "composer --version", output: "Composer version 2.8.5" },
      { command: "npm list react", output: "react@19.2.7" },
      { command: "php artisan --version", output: "Laravel Framework 12.x" },
    ],
  },
  {
    title: "Tools & CLI",
    subtitle: "Daily development tools",
    checks: [
      { command: "git --version", output: "git version 2.47.1" },
      { command: "vite --version", output: "vite/8.1.4" },
      { command: "composer diagnose", output: "Checking platform settings: OK" },
    ],
  },
  {
    title: "Concepts",
    subtitle: "Core development concepts",
    checks: [
      { command: "REST API", output: "Resource-based endpoints · JSON · HTTP methods" },
      { command: "MVC Architecture", output: "Model → View → Controller" },
      { command: "Object-Oriented Programming", output: "Classes · Objects · Encapsulation" },
    ],
  },
];
