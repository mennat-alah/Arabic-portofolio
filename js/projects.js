let myProjects = [
  {
    catergory: "موقع ويب",
    name: "متجر إلكتروني متكامل",
    description: "منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات",
    tech: ["React", "Node.js", "MongoDB"],
    img: `assets/imgs/portfolio-1-BqicZ04C.webp`,
  },
  {
    catergory: "تطبيق",
    name: "تطبيق إدارة المهام",
    description: "تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي",
    tech: ["Firebase", "vue.js", "Tailwind"],
    img: `assets/imgs/portfolio-2-D0_acfF_.webp`,
  },
  {
    catergory: "تصميم",
    name: "موقع شخصي إبداعي",
    description: "تصميم موقع شخصي بأسلوب عصري وألوان جريئة",
    tech: ["Figma", "UI/UX", "Prototype"],
    img: `assets/imgs/portfolio-3-uJsBXCgl.webp`,
  },
  {
    catergory: "موقع ويب",
    name: "موقع شركة استشارية",
    description: "موقع احترافي لشركة استشارات مع نظام حجز المواعيد",
    tech: ["Next.js", "TypeScript", "Prisma"],
    img: `assets/imgs/portfolio-4-Czusdp5K.webp`,
  },
  {
    catergory: "تطبيق",
    name: "لوحة تحليلات اجتماعية",
    description: "منصة تحليل وإدارة حسابات التواصل الاجتماعي",
    tech: ["React", "Chart.js", "API"],
    img: `assets/imgs/portfolio-5-ChqqtI-W.webp`,
  },
  {
    catergory: "تصميم",
    name: "تصميم تطبيق جوال",
    description: "تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف",
    tech: ["Figma", "Adobe XD", "Sketch"],
    img: `assets/imgs/portfolio-9-Q6q-wpwU.webp`,
  },
  {
    catergory: "موقع ويب",
    name: "موقع مطعم وتوصيل",
    description: "منصة طلب طعام مع نظام توصيل وتتبع الطلبات",
    tech: ["React", "Express", "PostgreSQL"],
    img: `assets/imgs/portfolio-7-BXDNVwGk.webp`,
  },
  {
    catergory: "تطبيق",
    name: "تطبيق لياقة بدنية",
    description: "تطبيق متكامل لتتبع التمارين والتغذية والتقدم",
    tech: ["React Native", "Redux", "Firebase"],
    img: `assets/imgs/portfolio-8-BnHB_F_a.webp`,
  },
  {
    catergory: "تجارة",
    name: "متجر أزياء فاخر",
    description: "منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية",
    tech: ["Next.js", "Stripe", "Sanity"],
    img: `assets/imgs/portfolio-6-C9bxzsei.webp`,
  },
];

const projectsBtns = document.querySelectorAll("#myProjectsContainer button");
const grid = document.querySelector("[data-gallery-grid]");
const colors = {
  "موقع ويب": {
    badge: "bg-primary/20 text-primary",
    card: "hover:border-primary",
    icon: "hover:bg-primary",
  },
  تطبيق: {
    badge: "bg-secondary/20 text-secondary",
    card: "hover:border-secondary",
    icon: "hover:bg-secondary",
  },
  تصميم: {
    badge: "bg-accent/20 text-accent",
    card: "hover:border-accent",
    icon: "hover:bg-accent",
  },
  تجارة: {
    badge: "bg-accent/20 text-accent",
    card: "hover:border-accent",
    icon: "hover:bg-accent",
  },
};
const categories = {
  webProjects: "موقع ويب",
  appProjects: "تطبيق",
  designProjects: "تصميم",
  ecommerseProjects: "تجارة",
};

// Draws the project cards in the grid. With a category, shows only that type.
function showProjects(cate) {
  let container = ``;

  for (const project of myProjects) {
    if (cate && project.catergory !== cate) continue;

    const tech = project.tech
      .map(
        (t) =>
          `<p class="bg-border text-foreground rounded-md text-xs py-1 px-2 me-2">${t}</p>`,
      )
      .join("");

    const color = colors[project.catergory];
    container += `
<div class="group bg-card block w-full border border-border rounded-base shadow-xs overflow-hidden ${color.card} transition duration-300">        <div class="overflow-hidden relative">
          <img class="rounded-t-base aspect-3/2 w-full object-cover group-hover:scale-110 transition duration-500" src="${project.img}" alt="${project.name}">
            <div
                class="absolute group-hover:bg-linear-to-t group-hover:from-black group-hover:to-transparent bottom-0 h-1/2 inset-x-0 opacity-70 z-9 transition duration-500">
            </div>
        </div>
        <div class="p-6">
          <div class="flex justify-between items-center">
            <p class="px-4 py-2 ${color.badge} rounded-full text-sm font-medium">${project.catergory}</p>
            <div class="flex gap-2">
              <a href="#" class="bg-card border border-border text-foreground ${color.icon}  rounded-2xl p-3"><i class="fa-regular fa-eye"></i></a>
              <a href="#" class="bg-card border border-border text-foreground ${color.icon}  rounded-2xl p-3"><i class="fa-brands fa-github"></i></a>
            </div>
          </div>
          <h5 class="my-3 text-2xl font-semibold text-foreground text-start">${project.name}</h5>
          <h6 class="text-base font-light text-muted text-start">${project.description}</h6>
          <div class="flex mt-3">${tech}</div>
        </div>
      </div>`;
  }

  grid.innerHTML = container;
}

// Marks the chosen button as pressed and shows its projects.
function selectButton(button) {
  projectsBtns.forEach((b) => b.setAttribute("aria-pressed", b === button));
  showProjects(categories[button.id]); // "all" gives undefined, so no filter
}

// Adds click events to the filter buttons and shows all projects at the start.
export function initProjects() {
  projectsBtns.forEach((button) => {
    button.addEventListener("click", () => selectButton(button));
  });
  selectButton(document.getElementById("allProjects")); // first one selected at start
}
