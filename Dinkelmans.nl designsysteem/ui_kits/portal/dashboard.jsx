function Dashboard({ onNav }) {
  const { Card, AppTile, Badge, Checkbox, Button } = window.DK;
  const links = window.PORTAL_LINKS.slice(0, 6);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <section style={{ position: "relative", overflow: "hidden", borderRadius: "var(--radius-xl)", background: "var(--bg-surface)", border: "1px solid var(--border-1)", padding: "40px 40px 44px" }}>
        <div style={{ position: "absolute", right: -80, bottom: -220, width: 440, height: 440, borderRadius: "50%", background: "var(--orange-100)" }} />
        <div style={{ position: "absolute", right: 40, bottom: -150, width: 260, height: 260, borderRadius: "50%", background: "var(--orange-300)" }} />
        <div style={{ position: "absolute", right: 120, bottom: -90, width: 120, height: 120, borderRadius: "50%", background: "var(--orange-500)" }} />
        <div style={{ position: "relative", maxWidth: 520 }}>
          <div className="dk-eyebrow">Maandag 14 december</div>
          <h1 className="dk-display" style={{ marginTop: 12 }}>Goedemorgen<span className="dk-dot">.</span></h1>
          <p className="dk-lead" style={{ marginTop: 12 }}>Je hebt vandaag drie afspraken en drie nieuwe mails.</p>
        </div>
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 className="dk-h3">Snel naar</h2>
          <Button variant="ghost" size="sm" iconRight="arrow-right" onClick={() => onNav("links")}>Alle links</Button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
          {links.map((l) => <AppTile key={l.id} icon={l.icon} title={l.title} subtitle={l.subtitle} tone={l.tone} badge={l.count ? <Badge tone="solid">{l.count}</Badge> : null} />)}
        </div>
      </section>
      <section style={{ display: "grid", gridTemplateColumns: "minmax(0,3fr) minmax(0,2fr)", gap: 16 }}>
        <Card style={{ padding: 28 }}>
          <h2 className="dk-h3">Vandaag</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 16 }}>
            {window.PORTAL_AGENDA.map((a) => (
              <div key={a.time} style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", alignItems: "center", gap: 12, padding: "12px 0" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>{a.time}</span>
                <span><span style={{ display: "block", fontWeight: 600 }}>{a.title}</span><span className="dk-small">{a.where}</span></span>
                {a.tone === "brand" && <Badge tone="brand">Straks</Badge>}
              </div>
            ))}
          </div>
        </Card>
        <Card variant="soft" style={{ padding: 28 }}>
          <h2 className="dk-h3">Even onthouden</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
            <Checkbox label="Boodschappen doen" defaultChecked />
            <Checkbox label="Fiets ophalen bij de maker" />
            <Checkbox label="Verjaardagskaart oma" description="Voor vrijdag op de post" />
          </div>
        </Card>
      </section>
    </div>
  );
}
window.Dashboard = Dashboard;
