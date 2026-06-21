import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <Link
        to="/"
        style={{
          color: "#635bff",
          fontWeight: "bold",
          textDecoration: "none"
        }}
      >
        Go Business
      </Link>

      <div>
        <button
          style={{
            marginRight: "10px",
            background: "#635bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "20px"
          }}
        >
          Try for free
        </button>

        <button
          onClick={onLogout}
          style={{
            padding: "10px 20px",
            background: "white",
            border: "1px solid red",
            color: "red",
            borderRadius: "10px"
          }}
        >
          Log out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;