import { FiShoppingBag } from "react-icons/fi";

const Header = ({ webName }) => {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: "16px",
        paddingLeft: "32px",
        paddingRight: "32px",
        paddingBottom: "16px",
        background: "linear-gradient(90deg, #38b2ac 0%, #4299e1 100%)", // green to blue
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
        position: "fixed",
        top: 0,
        width: "calc(100vw - 64px)",
        // zIndex: 1000,
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)", // for Safari
        borderBottom: "1px solid rgba(255, 255, 255, 0.18)",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: "2rem",
          color: "#fff", // white text for contrast
          letterSpacing: "2px",
        }}
      >
        {webName}
      </h1>
      <nav style={{ display: "flex", gap: "24px" }}>
        <a
          key={1}
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500",
            padding: "6px 12px",
            borderRadius: "4px",
            transition: "background 0.2s",
          }}
          href="#home"
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          Home
        </a>
        <a
          key={2}
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500",
            padding: "6px 12px",
            borderRadius: "4px",
            transition: "background 0.2s",
          }}
          href="#about"
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          About
        </a>
        <a
          key={3}
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500",
            padding: "6px 12px",
            borderRadius: "4px",
            transition: "background 0.2s",
          }}
          href="#contact"
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          Contact
        </a>
        <a
          key={4}
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500",
            padding: "6px 12px",
            borderRadius: "4px",
            transition: "background 0.2s",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
          href="#cart"
          aria-label="Shopping Bag"
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <FiShoppingBag size={22} color="#fff" />
          <span style={{ display: "none" }}>Cart</span>
        </a>
      </nav>
    </header>
  );
};

export default Header;
