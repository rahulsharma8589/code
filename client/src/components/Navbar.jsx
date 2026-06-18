import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  // Check if a user is saved in LocalStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    // Delete the user from storage to log them out
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      padding: "0 20px", 
      height: "60px", 
      backgroundColor: "#161623", 
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      fontFamily: "sans-serif"
    }}>
      {/* LEFT SIDE: Logo */}
      <div>
        <Link to="/" style={{ textDecoration: "none", color: "#007acc", fontSize: "22px", fontWeight: "900", letterSpacing: "1px" }}>
          CodeStash
        </Link>
      </div>

      {/* RIGHT SIDE: Navigation Links */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        
        {/* If user IS logged in, show these: */}
        {user ? (
          <>
            <Link to="/dashboard" style={{ textDecoration: "none", color: "#ccc", fontWeight: "bold", fontSize: "14px" }}>My Dashboard</Link>
            <Link to="/create" style={{ textDecoration: "none", backgroundColor: "#007acc", color: "white", padding: "6px 15px", borderRadius: "5px", fontWeight: "bold", fontSize: "14px" }}>+ New Project</Link>
            <span style={{ color: "gray", marginLeft: "10px", marginRight: "10px" }}>|</span>
            <span style={{ color: "#fff", fontSize: "14px" }}>Hi, {user.firstName || user.username}!</span>
            <button onClick={handleLogout} style={{ background: "transparent", border: "1px solid #ff4d4d", color: "#ff4d4d", padding: "5px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", fontWeight: "bold" }}>Logout</button>
          </>
        ) : (
          /* If user is NOT logged in, show these: */
          <>
            <Link to="/login" style={{ textDecoration: "none", color: "#ccc", fontWeight: "bold", fontSize: "14px" }}>Login</Link>
            <Link to="/register" style={{ textDecoration: "none", backgroundColor: "#8a2be2", color: "white", padding: "6px 15px", borderRadius: "5px", fontWeight: "bold", fontSize: "14px" }}>Sign Up</Link>
          </>
        )}

      </div>
    </div>
  );
}