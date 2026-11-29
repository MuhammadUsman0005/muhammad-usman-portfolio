export interface Skill {
  name: string;
  state: "using" | "learning";
  isPlaceholder: boolean;
}
export interface SkillGroup {
  title: string;
  items: Skill[];
}
const using = (name: string, isPlaceholder = false): Skill => ({
  name,
  state: "using",
  isPlaceholder,
});
const learning = (name: string): Skill => ({ name, state: "learning", isPlaceholder: true });
export const skills: SkillGroup[] = [
  { title: "Programming", items: [using("Python"), learning("C++"), learning("SQL")] },
  {
    title: "AI & Machine Learning",
    items: [
      using("scikit-learn"),
      using("NumPy"),
      learning("Pandas"),
      using("Matplotlib"),
      learning("Computer vision basics"),
    ],
  },
  { title: "Data & Databases", items: [learning("SQL"), learning("Relational modelling")] },
  {
    title: "Tools",
    items: [learning("Git"), using("GitHub"), learning("VS Code"), learning("Jupyter")],
  },
];
