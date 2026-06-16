"use client";

const links = [
  { label: "Spotify", note: "Stream the single", tone: "green" },
  { label: "Apple Music", note: "Add to library", tone: "magenta" },
  { label: "YouTube", note: "Watch and listen", tone: "cyan" },
  { label: "Bandcamp", note: "Support direct", tone: "amber" },
];

export function SmartlinkActions({ releaseId }: { releaseId: string }) {
  async function track(label: string) {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ releaseId, type: "smartlink_click", label }),
    });
  }

  return (
    <div className="grid">
      {links.map((link) => (
        <button key={link.label} className="button secondary smartlink-card" onClick={() => track(link.label)}>
          <span>
            <strong>{link.label}</strong>
            <span className="kicker" style={{ display: "block" }}>
              {link.note}
            </span>
          </span>
          <span className={`chip ${link.tone === "amber" ? "" : link.tone}`}>
            <span className="icon" aria-hidden="true">
              go
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
