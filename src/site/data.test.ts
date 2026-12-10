import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { experience, fit, profile, projects, skills } from "./data";
import { getRoleTarget } from "./roles";

const sectionIds = ["#fit", "#ai", "#experience", "#work", "#skills", "#proof", "#contact"];

describe("content", () => {
  it("links every fit row to a section that exists", () => {
    for (const row of fit) expect(sectionIds).toContain(row.anchor);
  });

  it("has no empty strings in fit rows", () => {
    for (const row of fit) {
      expect(row.need.trim()).not.toBe("");
      expect(row.evidence.trim()).not.toBe("");
    }
  });

  it("uses https for every external project link", () => {
    for (const p of projects) {
      expect(p.live).toMatch(/^https:\/\//);
      if (p.code) expect(p.code).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("keeps project slugs unique", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("lists exactly one current job, first", () => {
    expect(experience.filter((j) => j.current)).toHaveLength(1);
    expect(experience[0].current).toBe(true);
  });

  it("ships the resume file the site links to", () => {
    expect(existsSync(resolve(__dirname, "../../public", profile.resume.slice(1)))).toBe(true);
  });

  it("has no empty skill groups", () => {
    for (const g of skills) expect(g.items.length).toBeGreaterThan(0);
  });
});

describe("getRoleTarget", () => {
  it("returns null without a for= parameter", () => {
    expect(getRoleTarget("")).toBeNull();
  });

  it("matches a known company case-insensitively", () => {
    expect(getRoleTarget("?for=FieldNation")?.company).toBe("Field Nation");
  });

  it("ignores unknown or hostile values", () => {
    expect(getRoleTarget("?for=unknown")).toBeNull();
    expect(getRoleTarget("?for=<script>")).toBeNull();
    expect(getRoleTarget("?for=__proto__")).toBeNull();
  });
});
