import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function PostItem() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    type: "",
    location: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleImageChange = (e) => {

    setImage(e.target.files[0]);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("type", formData.type);
      data.append("location", formData.location);

      data.append("image", image);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/items/create",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success(response.data.message);

      setFormData({
        title: "",
        description: "",
        category: "",
        type: "",
        location: ""
      });

      setImage(null);

      navigate("/");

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
      p-6
    ">

      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          p-5 md:p-8
          rounded-xl
          shadow-md
          w-full
          max-w-lg
        "
      >

        <h1 className="
          text-2xl md:text-3xl
          font-bold
          mb-6
          text-center
        ">

          Post Lost/Found Item

        </h1>

        <input
          type="text"
          name="title"
          placeholder="Item Title"
          value={formData.title}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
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
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        >

          <option value="">
            Select Type
          </option>

          <option value="lost">
            Lost
          </option>

          <option value="found">
            Found
          </option>

        </select>

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="
            w-full
            border
            p-3
            rounded
            mb-4
          "
        />

        <div className="mb-4">

          <label className="
            block
            mb-2
            font-semibold
          ">

            Upload Item Image

          </label>

          <input
            type="file"
            onChange={handleImageChange}
            className="
              w-full
              border
              border-gray-300
              p-3
              rounded
              bg-white
              cursor-pointer
              file:mr-4
              file:py-2
              file:px-4
              file:rounded
              file:border-0
              file:bg-black
              file:text-white
              hover:file:bg-gray-800
            "
          />

        </div>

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

          Submit Item

        </button>

      </form>

    </div>

  );
}

export default PostItem;