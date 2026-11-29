import { describe, expect, it } from "vitest";
import { filterProjects, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { social } from "@/data/social";
import { skills } from "@/data/skills";
import { journey } from "@/data/journey";
import { validateContact } from "@/data/contact";
import { shouldShowPlaceholderBadge } from "@/components/portfolio/primitives";
import { verifiedResults } from "@/components/portfolio/pages";

describe("Verified portfolio facts and placeholder rules", () => {
  it("keeps the supplied owner and education facts", () => {
    expect(profile.name).toBe("Muhammad Usman");
    expect(profile.role).toBe("AI/ML Student Developer");
    expect(profile.institution).toBe("Islamia College University");
    expect(profile.semester).toBe("5th semester");
  });
  it("contains exactly the four verified projects without invented results", () => {
    expect(projects.map((p) => p.title)).toEqual([
      "Student Dropout Prediction System",
      "GPA Pro",
      "Stock Market Analyzer",
      "NumPy Image Processor",
    ]);
    expect(projects.every((p) => p.status === "Completed" && p.results.length === 0)).toBe(true);
  });
  it("never provides a fabricated GPA Pro repository", () => {
    const gpa = projects.find((p) => p.slug === "gpa-pro");
    expect(gpa?.github).toEqual({ url: null, isPlaceholder: true });
  });
  it("uses only the clearly fake placeholder email", () => {
    expect(social.find((s) => s.url.startsWith("mailto:"))).toEqual({
      name: "your-email@example.com",
      url: "mailto:your-email@example.com",
      isPlaceholder: true,
    });
  });
  it("tags unsupported skills and learning milestones", () => {
    for (const name of [
      "C++",
      "SQL",
      "Pandas",
      "Relational modelling",
      "Git",
      "VS Code",
      "Jupyter",
      "Computer vision basics",
    ]) {
      const matches = skills.flatMap((g) => g.items).filter((s) => s.name === name);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.every((s) => s.isPlaceholder)).toBe(true);
    }
    expect(journey.filter((j) => j.isPlaceholder)).toHaveLength(3);
  });
  it("shows placeholder badges only when both flags permit them", () => {
    expect(shouldShowPlaceholderBadge(true, true)).toBe(true);
    expect(shouldShowPlaceholderBadge(true, false)).toBe(false);
    expect(shouldShowPlaceholderBadge(false, true)).toBe(false);
  });
  it("does not expose unverified case-study results", () => {
    const first = projects[0];
    if (!first) throw new Error("Missing verified project");
    expect(
      verifiedResults({ ...first, results: [{ text: "Unverified result", isPlaceholder: true }] }),
    ).toEqual([]);
    expect(
      verifiedResults({ ...first, results: [{ text: "Verified result", isPlaceholder: false }] }),
    ).toHaveLength(1);
  });
});
describe("Project filters and contact validation", () => {
  it("filters the actual four projects into their categories", () => {
    expect(filterProjects("All")).toHaveLength(4);
    expect(filterProjects("AI & Machine Learning").map((p) => p.slug)).toEqual([
      "student-dropout-prediction-system",
    ]);
    expect(filterProjects("Python Applications").map((p) => p.slug)).toEqual([
      "gpa-pro",
      "numpy-image-processor",
    ]);
    expect(filterProjects("Data Analysis").map((p) => p.slug)).toEqual(["stock-market-analyzer"]);
    expect(filterProjects("All", [])).toEqual([]);
    expect(
      filterProjects(
        "All",
        Array.from({ length: 12 }, () => projects[0]).filter((p) => p !== undefined),
      ),
    ).toHaveLength(12);
  });
  it("rejects missing names, malformed emails and short messages", () => {
    expect(
      Object.keys(validateContact({ name: "", email: "not-an-email", message: "short" })),
    ).toEqual(["name", "email", "message"]);
  });
  it("accepts a complete message without requiring a service", () => {
    expect(
      validateContact({
        name: "Recruiter",
        email: "recruiter@example.com",
        message: "I would like to discuss an internship opportunity.",
      }),
    ).toEqual({});
  });
});
