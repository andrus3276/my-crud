import { useNavigate, useLocation } from "react-router-dom";

const NavLink = ({ to, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname === to;

  const handleClick = (e) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      className={`nav-link ${isActive ? "active" : ""}`}
      style={{
        color: isActive ? "#fff" : "rgba(255, 255, 255, 0.55)",
        textDecoration: "none",
        display: "block",
        padding: "0.5rem 1rem",
        transition: "color 0.15s ease-in-out",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "rgba(255, 255, 255, 0.75)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = isActive
          ? "#fff"
          : "rgba(255, 255, 255, 0.55)";
      }}>
      {children}
    </a>
  );
};

export default NavLink;
