import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Login() {

  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const url = isLogin
        ? "http://localhost:5000/api/users/login"
        : "http://localhost:5000/api/users/register";

      const response = await axios.post(
        url,
        formData
      );

      if (isLogin) {

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "role",
          response.data.role
        );

        toast.success("Logged in successfully");

        setTimeout(() => {

          navigate("/");

          window.location.reload();

        }, 2000);

      } else {

        toast.success("Registration Successful");

        setIsLogin(true);

        setFormData({
          name: "",
          email: "",
          password: ""
        });

      }

    } catch (error) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  return (

    <div className="
      min-h-screen
      bg-gray-100
      flex
      justify-center
      items-center
      px-4
    ">

      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          p-5 md:p-8
          rounded-xl
          shadow-md
          w-full
          max-w-md
        "
      >

        <h1 className="
          text-2xl md:text-3xl
          font-bold
          mb-6
          text-center
        ">

          {isLogin ? "Login" : "Create Account"}

        </h1>

        {!isLogin && (

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded
              mb-4
            "
          />

        )}

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        />

        <button
          type="submit"
          className="
            w-full
            bg-black
            text-white
            py-3
            rounded
            hover:bg-gray-800
            transition
          "
        >

          {isLogin ? "Login" : "Register"}

        </button>

        <p className="text-center mt-4">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"
          }

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="
              text-blue-600
              ml-2
              font-semibold
            "
          >

            {isLogin ? "Register" : "Login"}

          </button>

        </p>

      </form>

    </div>

  );
}

export default Login;