export interface JourneyEntry {
  date: string;
  title: string;
  text: string;
  isPlaceholder: boolean;
}
export const journey: JourneyEntry[] = [
  {
    date: "In progress",
    title: "BS Artificial Intelligence",
    text: "Islamia College University · Peshawar, Pakistan · 5th semester",
    isPlaceholder: false,
  },
  {
    date: "Learning milestone",
    title: "Foundations in Python",
    text: "Replace with a verified learning milestone and date.",
    isPlaceholder: true,
  },
  {
    date: "Learning milestone",
    title: "Exploring data analysis",
    text: "Replace with a verified learning milestone and date.",
    isPlaceholder: true,
  },
  {
    date: "Learning milestone",
    title: "From models to applications",
    text: "Replace with a verified learning milestone and date.",
    isPlaceholder: true,
  },
];
