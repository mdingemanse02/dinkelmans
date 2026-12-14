function Notes() {
  const { Card, Button, Tag } = window.DK;
  const notes = [
    { t: "Wifi-wachtwoord gasten", b: "Staat op de koelkast, achter de foto van Texel.", tag: "Thuis" },
    { t: "Cadeau-ideeën", b: "Kookboek voor papa, puzzel 1000 stukjes, bloembollen.", tag: "Familie" },
    { t: "Klusjes voorjaar", b: "Dakgoot, schutting beitsen, fietsenhok opruimen.", tag: "Thuis" }
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <h1 className="dk-h1">Notities</h1>
        <Button icon="note-pencil" variant="secondary">Nieuwe notitie</Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {notes.map((n) => (
          <Card key={n.t} interactive style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 170 }}>
            <h3 className="dk-h4">{n.t}</h3>
            <p className="dk-small" style={{ flex: 1 }}>{n.b}</p>
            <div><Tag>{n.tag}</Tag></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
window.Notes = Notes;
