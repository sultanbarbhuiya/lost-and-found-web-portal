import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    setToken(localStorage.getItem("token"));

    setRole(localStorage.getItem("role"));

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("role");

    setToken(null);

    setRole(null);

    window.location.reload();

  };

  return (

    <nav className="
      sticky
      top-0
      z-50
      bg-black
      text-white
      px-6
      md:px-10
      py-4
      flex
      justify-between
      items-center
      shadow-md
      relative
    ">

      {/* LOGO */}

      <Link
        to="/"
        className="
          absolute
          left-1/2
          -translate-x-1/2
          md:static
          md:translate-x-0
          text-2xl
          md:text-3xl
          font-bold
          tracking-wide
        "
      >

        Lost & Found

      </Link>

      {/* MOBILE MENU BUTTON */}

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="
          md:hidden
          text-white
          ml-auto
        "
      >

        {menuOpen
          ? <X size={30} />
          : <Menu size={30} />
        }

      </button>

      {/* NAV LINKS */}

      <div className={`
        ${
          menuOpen ? "flex" : "hidden"
        }

        md:flex
        flex-col
        md:flex-row
        absolute
        md:static
        top-20
        left-0
        w-full
        md:w-auto
        bg-black
        md:bg-transparent
        items-center
        gap-6
        py-6
        md:py-0
        text-sm
        md:text-lg
      `}>

        <Link
          to="/"
          className="hover:text-gray-300 transition"
        >

          Home

        </Link>

        <Link
          to="/post"
          className="hover:text-gray-300 transition"
        >

          Post Item

        </Link>

        {(!token || role === "admin") && (

          <Link
            to="/admin"
            className="hover:text-gray-300 transition"
          >

            Admin

          </Link>

        )}

        {!token ? (

          <Link
            to="/login"
            className="
              bg-white
              text-black
              px-4
              py-2
              rounded-lg
              font-semibold
              hover:bg-gray-200
              transition
            "
          >

            Login / Sign up

          </Link>

        ) : (

          <button
            onClick={handleLogout}
            className="
              bg-red-600
              px-4
              py-2
              rounded-lg
              hover:bg-red-700
              transition
            "
          >

            Logout

          </button>

        )}

      </div>

    </nav>

  );

}

export default Navbar;