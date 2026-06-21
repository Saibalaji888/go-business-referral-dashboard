import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>404</h1>

      <p>Page not found</p>

      <Link to="/">
        Back to dashboard
      </Link>
    </div>
  );
};

export default NotFound;