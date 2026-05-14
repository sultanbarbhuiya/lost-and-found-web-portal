import { useEffect, useState } from "react";
import axios from "axios";

import ItemCard from "../components/ItemCard";

function Home() {

  const [items, setItems] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  useEffect(() => {

    fetchItems();

  }, []);

  const fetchItems = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/items"
      );

      setItems(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const filteredItems = items.filter((item) => {

    const matchesSearch =
      item.title.toLowerCase().includes(
        search.toLowerCase()
      );

    let matchesFilter = true;

    if (filter === "all") {

      matchesFilter =
        item.status === "approved" ||
        item.status === "completed";

    }

    else if (filter === "lost") {

      matchesFilter =
        item.type === "lost" &&
        item.status === "approved";

    }

    else if (filter === "found") {

      matchesFilter =
        item.type === "found" &&
        item.status === "approved";

    }

    else if (filter === "completed") {

      matchesFilter =
        item.status === "completed";

    }

    return matchesSearch && matchesFilter;

  });

  return (

    <div className="
      bg-gray-100
      min-h-screen
    ">

      {/* HERO SECTION */}

      <div className="
        bg-black
        text-white
        py-20
        px-10
        text-center
      ">

        <h1 className="
          text-5xl
          font-bold
          mb-4
        ">

          Lost & Found Portal

        </h1>

        <p className="
          text-lg
          text-gray-300
          max-w-2xl
          mx-auto
        ">

          Secure and privacy-focused
          platform for managing lost
          and found items inside campus.

        </p>

      </div>

      {/* FILTER BUTTONS */}

      <div className="
        flex
        justify-center
        gap-4
        mt-8
        flex-wrap
        px-4
      ">

        <button
          onClick={() => setFilter("all")}
          className={`
            px-5
            py-2
            rounded-full
            text-white
            transition

            ${filter === "all"
              ? "bg-black"
              : "bg-gray-500 hover:bg-gray-600"
            }
          `}
        >

          All

        </button>

        <button
          onClick={() => setFilter("lost")}
          className={`
            px-5
            py-2
            rounded-full
            text-white
            transition

            ${filter === "lost"
              ? "bg-red-600"
              : "bg-red-400 hover:bg-red-500"
            }
          `}
        >

          Lost

        </button>

        <button
          onClick={() => setFilter("found")}
          className={`
            px-5
            py-2
            rounded-full
            text-white
            transition

            ${filter === "found"
              ? "bg-blue-600"
              : "bg-blue-400 hover:bg-blue-500"
            }
          `}
        >

          Found

        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`
            px-5
            py-2
            rounded-full
            text-white
            transition

            ${filter === "completed"
              ? "bg-green-700"
              : "bg-green-500 hover:bg-green-600"
            }
          `}
        >

          Completed

        </button>

      </div>

      {/* SEARCH BAR */}

      <div className="
        flex
        justify-center
        mt-8
        px-4
      ">

        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            max-w-xl
            border
            p-4
            rounded-xl
            shadow-sm
            focus:outline-none
            bg-white
          "
        />

      </div>

      {/* ITEMS SECTION */}

      <div className="p-10">

        <h2 className="
          text-3xl
          font-bold
          mb-8
        ">

          Available Items

        </h2>

        {filteredItems.length === 0 ? (

          <div className="
            text-center
            text-gray-500
            text-xl
            mt-20
          ">

            No items found.

          </div>

        ) : (

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          ">

            {filteredItems.map((item) => (

              <ItemCard
                key={item._id}
                item={item}
              />

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default Home;