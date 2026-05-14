import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  useEffect(() => {

    setToken(localStorage.getItem("token"));

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("token");

    setToken(null);

    window.location.reload();

  };

  return (

    <nav className="
      bg-black
      text-white
      px-8
      py-4
      flex
      justify-between
      items-center
      shadow-md
    ">

      <Link
        to="/"
        className="text-3xl font-bold"
      >

        Lost & Found

      </Link>

      <div className="space-x-6 text-lg">

        <Link to="/">
          Home
        </Link>

        <Link to="/post">
          Post Item
        </Link>

        <Link to="/admin">
          Admin
        </Link>

        {!token ? (
          <>

            <Link to="/login">
              Login / Sign up
            </Link>

          </>
        ) : (

          <button
            onClick={handleLogout}
            className="
              bg-red-600
              px-4
              py-2
              rounded
              hover:bg-red-700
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