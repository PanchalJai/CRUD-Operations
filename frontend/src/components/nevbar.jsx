import {Link} from "react-router-dom"

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg d-flex justify-content-between px-5  bg-dark  ">
            <Link to="/" type="button" className="navbar-brand text-white "  >
                    Home
            </Link>

            <div>
                <Link to="/user/new" className="btn btn-outline-info fw-bold  "> Create</Link>
            </div>
        </nav>
    )
}

export default Navbar;