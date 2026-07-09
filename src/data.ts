export const profile = {
  name: "Paulo Henrique Pereira",
  brand: "PH",
  brandSuffix: "dev",
  role: "Desenvolvedor Back-End & Full Stack",
  location: "Pinhais, PR",
  phoneDisplay: "(41) 99835-2918",
  whatsapp: "5541998352918",
  whatsappMessage:
    "Olá, Paulo! Vi seu portfólio e quero conversar sobre um projeto.",
  email: "paulohpereira@outlook.com.br",
  github: "https://github.com/paulo2606",
  linkedin: "https://linkedin.com/in/henriqpa",
};

export const skills = [
  "C#",
  ".NET / ASP.NET Core",
  "TypeScript",
  "React",
  "SQL Server",
  "APIs RESTful",
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
};

export const projects: Project[] = [
  {
    title: "NexusCRM",
    category: "Sistema sob medida",
    description:
      "Plataforma de gestão de clientes com filtros de busca avançados, persistência de parâmetros complexos e dashboards em tempo real.",
    tags: ["C#", "ASP.NET Core", "SQL Server", "React"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "FlowSync",
    category: "Automação & Integrações",
    description:
      "Motor de automação que conecta APIs e sistemas legados via webhooks, eliminando processos manuais e reduzindo erros operacionais.",
    tags: ["C#", "Azure Functions", "REST API", "CI/CD"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Vitrine Digital",
    category: "Site & Landing Page",
    description:
      "Site institucional rápido e responsivo, pensado para conversão, com animações fluidas e otimizado para SEO.",
    tags: ["TypeScript", "React", "GSAP", "SEO"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80",
  },
];

export const services = [
  {
    title: "Sites & Landing Pages",
    description: "Presença digital rápida, responsiva e feita para converter visitantes em clientes.",
  },
  {
    title: "Sistemas & Aplicações",
    description: "Softwares sob medida com arquitetura sólida (MVC/DDD) para resolver problemas reais do seu negócio.",
  },
  {
    title: "Automação & Integrações",
    description: "Conecto suas ferramentas e automatizo processos repetitivos com APIs e microserviços.",
  },
];
