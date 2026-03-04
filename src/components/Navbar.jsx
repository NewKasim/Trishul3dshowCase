const navLink = {
  textDecoration: "none",
  color: "white",
  transition: "0.3s",
  cursor: "pointer"
}

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      width: "100%",
      padding: "20px 10%",
      display: "flex",
      justifyContent: "space-between",
      backdropFilter: "blur(10px)",
      zIndex: 1000
    }}>
     
     

      <h2>Trishul Premiume</h2>
      <div style={{ display: "flex", gap: "30px" }}>
        <a href="#features" style={navLink} >Home</a>
        <a href="#features" style={navLink}>our Product</a>
        <a href="#features" style={navLink}>Contact us</a>
        <a href="#contact" style={navLink}>About us</a>
        <a href="#contact" style={navLink}>Catalouge</a>
      </div>
    </nav>
  )
}
