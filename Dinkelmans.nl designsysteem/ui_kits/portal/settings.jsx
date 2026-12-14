function Settings({ toast }) {
  const { Card, Input, Radio, Switch, Button } = window.DK;
  const Group = ({ title, children }) => (
    <section style={{ display: "grid", gridTemplateColumns: "220px minmax(0,1fr)", gap: 32, padding: "28px 0" }}>
      <h2 className="dk-h4">{title}</h2><div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 440 }}>{children}</div>
    </section>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <h1 className="dk-h1">Instellingen</h1>
      <Group title="Profiel">
        <Input label="Naam" defaultValue="Familie Dinkelmans" />
        <Input label="E-mailadres" type="email" defaultValue="thuis@dinkelmans.nl" />
      </Group>
      <Group title="Startpagina">
        <Radio name="start" label="Overzicht" description="Groet, snelkoppelingen en vandaag" defaultChecked />
        <Radio name="start" label="Links" description="Direct al je snelkoppelingen" />
      </Group>
      <Group title="Meldingen">
        <Switch label="Dagelijks overzicht" description="Elke ochtend om 7:00 in je mail" defaultChecked />
        <Switch label="Herinneringen" description="Bij afspraken in je agenda" />
      </Group>
      <div style={{ display: "flex", gap: 8, paddingLeft: 252 }}>
        <Button onClick={() => toast({ tone: "success", title: "Opgeslagen", message: "Je instellingen zijn bijgewerkt." })}>Opslaan</Button>
        <Button variant="ghost">Annuleer</Button>
      </div>
    </div>
  );
}
window.Settings = Settings;
