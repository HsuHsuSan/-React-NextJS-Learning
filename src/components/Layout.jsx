import { Outlet, Link, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <button onClick={() => navigate("/login")}>Logout</button>
      </nav>

      <hr />

      <Outlet />

      <hr />

      <footer>Footer Section</footer>
    </div>
  );
}

export default Layout;