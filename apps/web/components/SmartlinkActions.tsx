"use client";

export function SmartlinkActions({ releaseId }: { releaseId: string }) {
  async function track(label: string) {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ releaseId, type: "smartlink_click", label }),
    });
  }

  const links = ["Spotify", "Apple Music", "YouTube", "Bandcamp"];

  return (
    <div className="grid">
      {links.map((link) => (
        <button key={link} className="button secondary" onClick={() => track(link)}>
          <span aria-hidden="true">link</span>
          {link}
        </button>
      ))}
    </div>
  );
}
