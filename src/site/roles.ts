/**
 * Optional tailoring. Open the site with ?for=<key> (for example
 * ?for=fieldnation) to greet a specific team and frame the fit section around
 * their role. Without the parameter the site stays general.
 */
export type RoleTarget = {
  company: string;
  role: string;
  greeting: string;
  fitTitle: string;
  fitIntro: string;
};

export const roles: Record<string, RoleTarget> = {
  fieldnation: {
    company: "Field Nation",
    role: "Software Engineer, Full-Stack",
    greeting:
      "Hello, Field Nation team. This page maps my work to your full-stack role across web, API and AI-powered features.",
    fitTitle: "Why I fit Field Nation's full-stack role",
    fitIntro:
      "Each line pairs something the role asks for with where I have already done it. Follow a row to see the details.",
  },
};

export const defaultFit = {
  fitTitle: "What I bring to a product team",
  fitIntro:
    "Each line pairs something product teams need with where I have already done it. Follow a row to see the details.",
};

export function getRoleTarget(search: string): RoleTarget | null {
  const key = new URLSearchParams(search).get("for")?.toLowerCase().replace(/[^a-z0-9-]/g, "");
  return key && Object.prototype.hasOwnProperty.call(roles, key) ? roles[key] : null;
}
