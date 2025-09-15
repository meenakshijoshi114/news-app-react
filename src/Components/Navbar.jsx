import { Link } from "react-router-dom";

const Navbar = ({setCategory}) => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/"><span className="badge bg-light text-dark fs-44"></span>NewsMag</Link>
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

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <div className="nav-link" onClick={()=>setCategory("technology")}>Technology</div>
            </li>
             <li className="nav-item">
                <div className="nav-link" onClick={()=>setCategory("business")}>Business</div>
            </li>
             <li className="nav-item">
                <div className="nav-link" onClick={()=>setCategory("health")}>Health</div>
            </li>
             <li className="nav-item">
                <div className="nav-link" onClick={()=>setCategory("sports")}>Sports</div>
            </li>
             <li className="nav-item">
                <div className="nav-link" onClick={()=>setCategory("entertainment")}>Entertainment</div>
            </li>
                       
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown
              </Link>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/action">Action</Link></li>
                <li><Link className="dropdown-item" to="/another">Another action</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><Link className="dropdown-item" to="/something">Something else here</Link></li>
              </ul>
            </li>
           
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
