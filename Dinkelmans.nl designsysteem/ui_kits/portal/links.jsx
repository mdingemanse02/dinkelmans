function Links({ links, setLinks, openAdd, setOpenAdd, toast }) {
  const { Tabs, AppTile, Button, Dialog, Input, Select, Badge } = window.DK;
  const [tab, setTab] = React.useState("all");
  const [name, setName] = React.useState("");
  const [url, setUrl] = React.useState("");
  const [cat, setCat] = React.useState("home");
  const shown = tab === "all" ? links : links.filter((l) => l.cat === tab);
  const save = () => {
    if (!name) return;
    setLinks([...links, { id: Date.now(), icon: "globe-simple", title: name, subtitle: url || "nieuw", tone: "orange", cat }]);
    setOpenAdd(false); setName(""); setUrl("");
    toast({ tone: "success", title: "Opgeslagen", message: name + " staat erbij." });
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div><h1 className="dk-h1">Links</h1><p className="dk-small" style={{ marginTop: 6 }}>{links.length} snelkoppelingen</p></div>
        <Button icon="plus" onClick={() => setOpenAdd(true)}>Link toevoegen</Button>
      </div>
      <Tabs value={tab} onChange={setTab} items={[{ id: "all", label: "Alles" }, { id: "home", label: "Thuis" }, { id: "work", label: "Werk" }, { id: "money", label: "Geld" }]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
        {shown.map((l) => <AppTile key={l.id} icon={l.icon} title={l.title} subtitle={l.subtitle} tone={l.tone} badge={l.count ? <Badge tone="solid">{l.count}</Badge> : null} />)}
      </div>
      <Dialog open={openAdd} title="Link toevoegen" onClose={() => setOpenAdd(false)} actions={<><Button variant="ghost" onClick={() => setOpenAdd(false)}>Annuleer</Button><Button onClick={save} disabled={!name}>Opslaan</Button></>}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input label="Naam" placeholder="Bijv. Huisarts" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          <Input label="Webadres" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} />
          <Select label="Categorie" value={cat} onChange={(e) => setCat(e.target.value)} options={[{ value: "home", label: "Thuis" }, { value: "work", label: "Werk" }, { value: "money", label: "Geld" }]} />
        </div>
      </Dialog>
    </div>
  );
}
window.Links = Links;
