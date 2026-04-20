/**
 * API helper — sends skills + resume to backend /api/analyze
 * Backend proxied via Vite → Express on port 3001
 */
export async function analyzeCareer({ skills, resumeText, confidenceLevel, file }) {
  let body;
  let headers = {};

  if (file) {
    // Multipart form data for PDF uploads
    const fd = new FormData();
    fd.append("skills", skills);
    fd.append("resumeText", resumeText || "");
    fd.append("confidenceLevel", String(confidenceLevel));
    fd.append("file", file);
    body = fd;
    // Don't set Content-Type — browser sets it with boundary
  } else {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify({
      skills,
      resumeText: resumeText || "",
      confidenceLevel,
    });
  }

  const response = await fetch("/api/analyze", {
    method: "POST",
    headers,
    body,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "Analysis failed. Please try again.");
  }

  return data;
}
