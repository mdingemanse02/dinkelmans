function Shell({ screen, onNav, onLogout, children }) {
  const { Wordmark, NavItem, Input, IconButton, Tooltip, Avatar, Badge } = window.DK;
  const nav = [["home", "Overzicht", "house"], ["links", "Links", "link-simple"], ["notes", "Notities", "note"], ["settings", "Instellingen", "gear-six"]];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "248px minmax(0,1fr)", minHeight: "100vh" }}>
      <aside style={{ position: "sticky", top: 0, height: "100vh", padding: "28px 16px 20px", display: "flex", flexDirection: "column", gap: 36, background: "var(--bg-surface)", borderRight: "1px solid var(--border-1)" }}>
        <div style={{ padding: "0 12px" }}><Wordmark size={24} /></div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {nav.map(([id, label, icon]) => <NavItem key={id} icon={icon} active={screen === id} onClick={() => onNav(id)}>{label}</NavItem>)}
        </nav>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10, padding: "0 8px" }}>
          <Avatar name="Familie Dinkelmans" />
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 600, fontSize: 14 }}>Dinkelmans</div><div className="dk-small" style={{ fontSize: 12 }}>Thuis</div></div>
          <Tooltip label="Uitloggen"><IconButton icon="sign-out" label="Uitloggen" size="sm" onClick={onLogout} /></Tooltip>
        </div>
      </aside>
      <main style={{ minWidth: 0 }}>
        <header style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 40px" }}>
          <div style={{ flex: 1, maxWidth: 420 }}><Input icon="magnifying-glass" placeholder="Zoek in je portal" /></div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
            <Tooltip label="Meldingen" side="bottom"><IconButton icon="bell" label="Meldingen" /></Tooltip>
            <Tooltip label="Nieuw" side="bottom"><IconButton icon="plus" label="Nieuw" variant="primary" onClick={() => onNav("links", true)} /></Tooltip>
          </div>
        </header>
        <div style={{ padding: "16px 40px 64px", maxWidth: 1120 }}>{children}</div>
      </main>
    </div>
  );
}
window.Shell = Shell;
