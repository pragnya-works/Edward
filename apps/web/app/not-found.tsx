import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

const STYLES = `
body{margin:0;background:#060708}
.missing-page{box-sizing:border-box;font-family:var(--font-sans),sans-serif;display:flex;flex-direction:column;justify-content:center;min-height:100svh;padding:2rem clamp(1.25rem,6vw,6rem);background:#060708;color:#f1f4f4}
.missing-page h1{margin:0;font-size:clamp(2.75rem,1.4rem + 5vw,6rem);font-weight:500;letter-spacing:-.05em;line-height:.95}
.missing-page p{max-width:28rem;margin:1.5rem 0 0;color:#9ba4a6;font-size:1.125rem;line-height:1.5}
.missing-page a{align-self:flex-start;margin-top:2.25rem;padding:.9rem 1.75rem;border-radius:999px;background:#f1f4f4;color:#060708;font-weight:500;text-decoration:none}
.missing-page a{outline:none}
.missing-page a:focus-visible{text-decoration:underline}
`;

const HOME_HREF = "/";

export default function NotFound() {
  return (
    <main className="missing-page">
      <style>{STYLES}</style>
      <h1>
        There is no
        <br />
        page here
      </h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <a href={HOME_HREF}>Back to Edward</a>
    </main>
  );
}
