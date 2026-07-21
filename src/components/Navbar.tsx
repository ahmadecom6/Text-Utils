import { Link, NavLink } from "react-router-dom";

type NavbarProps = {
  title?: string;
  aboutText?: string;
  mode: "light" | "dark";
  toggleMode: () => void;
};

export default function Navbar({
  title = "TextUtils",
  aboutText = "About",
  mode,
  toggleMode,
}: NavbarProps) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          {title}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active" : ""
                  } ${mode === "light" ? "text-dark" : "text-light"}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active" : ""
                  } ${mode === "light" ? "text-dark" : "text-light"}`
                }
              >
                {aboutText}
              </NavLink>
            </li>
          </ul>

          <form className="d-flex me-3" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />

            <button
              className={`btn btn-outline-${
                mode === "light" ? "dark" : "light"
              }`}
              type="submit"
            >
              Search
            </button>
          </form>

          <div
            className={`form-check form-switch text-${
              mode === "light" ? "dark" : "light"
            }`}
          >
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="flexSwitchCheckDefault"
              checked={mode === "dark"}
              onChange={toggleMode}
            />

            <label
              className="form-check-label"
              htmlFor="flexSwitchCheckDefault"
            >
              Enable Dark Mode
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}