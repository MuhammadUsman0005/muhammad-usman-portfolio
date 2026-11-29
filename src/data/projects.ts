import type { ContentItem } from "./profile";
export const categories = [
  "All",
  "AI & Machine Learning",
  "Python Applications",
  "Data Analysis",
] as const;
export type Category = (typeof categories)[number];
export interface Project {
  slug: string;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  tech: string[];
  status: "Completed" | "In progress" | "Proposed";
  academic: boolean;
  github: { url: string | null; isPlaceholder: boolean };
  image: { src: string; alt: string; isPlaceholder: boolean };
  problem: ContentItem;
  objectives: ContentItem[];
  solution: ContentItem;
  implementation: ContentItem;
  architecture: { src: string; alt: string; isPlaceholder: boolean };
  screenshots: { src: string; alt: string; isPlaceholder: boolean }[];
  results: ContentItem[];
}
const draft = (text: string): ContentItem => ({ text, isPlaceholder: true });
const architecture = {
  src: "/images/architecture.svg",
  alt: "Replaceable diagram of input, processing, and output",
  isPlaceholder: true,
};
export const projects: Project[] = [
  {
    slug: "student-dropout-prediction-system",
    title: "Student Dropout Prediction System",
    description:
      "An academic machine-learning project that estimates student dropout risk from student attributes, served through a FastAPI backend and a simple web interface.",
    category: "AI & Machine Learning",
    tech: ["Python", "scikit-learn", "Gradient Boosting", "FastAPI", "Pydantic"],
    status: "Completed",
    academic: true,
    github: {
      url: "https://github.com/MuhammadUsman0005/Student-Dropout-Prediction-System",
      isPlaceholder: false,
    },
    image: {
      src: "/images/dropout.svg",
      alt: "Conceptual illustration of a student-risk prediction interface",
      isPlaceholder: true,
    },
    problem: draft(
      "Explore how student attributes could help identify students who may need academic support.",
    ),
    objectives: [
      draft("Build an approachable interface for a machine-learning prediction workflow."),
      draft("Validate input before passing it to the model."),
    ],
    solution: draft(
      "A model-backed workflow connects student attributes to a prediction interface.",
    ),
    implementation: draft(
      "Proposed case-study outline: data preparation, model training, API validation, and interface integration. Replace with verified implementation details.",
    ),
    architecture,
    screenshots: [
      {
        src: "/images/dropout.svg",
        alt: "Placeholder interface illustration, not an actual screenshot",
        isPlaceholder: true,
      },
    ],
    results: [],
  },
  {
    slug: "gpa-pro",
    title: "GPA Pro",
    description:
      "A Python desktop application for managing academic performance, calculating SGPA and CGPA, tracking semesters, and planning academic targets.",
    category: "Python Applications",
    tech: ["Python", "Tkinter", "CSV"],
    status: "Completed",
    academic: false,
    github: { url: null, isPlaceholder: true },
    image: {
      src: "/images/gpa.svg",
      alt: "Conceptual illustration of an academic planner",
      isPlaceholder: true,
    },
    problem: draft("Bring semester records and academic planning into one desktop workflow."),
    objectives: [
      draft("Organize semester records in a readable view."),
      draft("Make academic target planning easier to explore."),
    ],
    solution: draft("A desktop interface combines records, calculations, and planning."),
    implementation: draft(
      "Add verified details about the Tkinter interface, calculation methods, and CSV storage.",
    ),
    architecture,
    screenshots: [
      {
        src: "/images/gpa.svg",
        alt: "Placeholder academic planner illustration",
        isPlaceholder: true,
      },
    ],
    results: [],
  },
  {
    slug: "stock-market-analyzer",
    title: "Stock Market Analyzer",
    description:
      "A Python project that calculates moving averages, daily returns, volatility, and rule-based signals.",
    category: "Data Analysis",
    tech: ["Python", "NumPy", "Matplotlib"],
    status: "Completed",
    academic: false,
    github: {
      url: "https://github.com/MuhammadUsman0005/Stock-Market-Analyzer",
      isPlaceholder: false,
    },
    image: {
      src: "/images/stock.svg",
      alt: "Conceptual illustration of a market analysis chart",
      isPlaceholder: true,
    },
    problem: draft("Explore price movements with repeatable numerical analysis."),
    objectives: [
      draft("Compare moving averages and daily returns."),
      draft("Visualize calculated signals alongside the underlying series."),
    ],
    solution: draft("Numerical calculations and plotting form a lightweight analysis workflow."),
    implementation: draft(
      "Add verified details about the data source, analytical functions, and plotting workflow.",
    ),
    architecture,
    screenshots: [
      {
        src: "/images/stock.svg",
        alt: "Placeholder chart, not actual market data",
        isPlaceholder: true,
      },
    ],
    results: [],
  },
  {
    slug: "numpy-image-processor",
    title: "NumPy Image Processor",
    description:
      "A learning project that manipulates RGB channels, converts to grayscale, adjusts brightness, and applies geometric transformations.",
    category: "Python Applications",
    tech: ["Python", "NumPy", "Matplotlib"],
    status: "Completed",
    academic: false,
    github: {
      url: "https://github.com/MuhammadUsman0005/NumPy-Image-Processor",
      isPlaceholder: false,
    },
    image: {
      src: "/images/image.svg",
      alt: "Conceptual pixel image and transformed grayscale counterpart",
      isPlaceholder: true,
    },
    problem: draft("Understand images as arrays and explore transformations directly."),
    objectives: [
      draft("Experiment with individual image channels."),
      draft("Compare an original image with its transformed output."),
    ],
    solution: draft("Array operations provide a direct way to inspect and manipulate image data."),
    implementation: draft(
      "Add verified examples of channel operations, brightness adjustment, and geometric transformations.",
    ),
    architecture,
    screenshots: [
      {
        src: "/images/image.svg",
        alt: "Placeholder pixel transformation illustration",
        isPlaceholder: true,
      },
    ],
    results: [],
  },
];
export function filterProjects(category: Category, items: Project[] = projects) {
  return category === "All" ? items : items.filter((p) => p.category === category);
}
