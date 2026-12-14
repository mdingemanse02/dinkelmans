function Login({ onLogin }) {
  const { Wordmark, Input, Button, Card } = window.DK;
  const [mail, setMail] = React.useState("thuis@dinkelmans.nl");
  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ position: "absolute", left: "50%", bottom: -560, marginLeft: -500, width: 1000, height: 1000, borderRadius: "50%", background: "var(--orange-100)" }} />
      <div style={{ position: "absolute", left: "50%", bottom: -380, marginLeft: -320, width: 640, height: 640, borderRadius: "50%", background: "var(--orange-300)" }} />
      <div style={{ position: "absolute", left: "50%", bottom: -220, marginLeft: -160, width: 320, height: 320, borderRadius: "50%", background: "var(--orange-500)" }} />
      <Card style={{ position: "relative", width: "100%", maxWidth: 420, padding: 36, borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)", display: "flex", flexDirection: "column", gap: 24 }}>
        <Wordmark size={28} />
        <div><h1 className="dk-h2">Welkom thuis<span className="dk-dot">.</span></h1><p className="dk-small" style={{ marginTop: 6 }}>Log in om naar je portal te gaan.</p></div>
        <Input label="E-mailadres" type="email" value={mail} onChange={(e) => setMail(e.target.value)} hint="We sturen je een inloglink." />
        <Button size="lg" block iconRight="arrow-right" onClick={onLogin}>Inloggen</Button>
      </Card>
    </div>
  );
}
window.Login = Login;
