export default function Features() {
  return (
    <section id="features" className="section">
      <h2 style={{ fontSize: "40px", marginBottom: "40px" }}>Features</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
        gap: "30px"
      }}>
        {["High Quality", "Modern Design", "Fast Performance"].map((item, i) => (
          <div key={i} style={{
            padding: "30px",
            background: "#1a1a1a",
            borderRadius: "20px"
          }}>
            <h3>{item}</h3>
            <p>Detailed description of feature goes here.</p>
          </div>
        ))}
      </div>
    </section>
  )
}
