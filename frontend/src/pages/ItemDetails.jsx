import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function ItemDetails() {

  const { id } = useParams();

  const [item, setItem] = useState(null);

  const [showForm, setShowForm] = useState(false);

  const [claimed, setClaimed] = useState(false);

  const [claimData, setClaimData] = useState({
    claimantName: "",
    color: "",
    brand: "",
    uniqueMark: ""
  });

  useEffect(() => {

    fetchItem();

  }, []);

  const fetchItem = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/items"
      );

      const foundItem = response.data.find(
        (i) => i._id === id
      );

      setItem(foundItem);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setClaimData({
      ...claimData,
      [e.target.name]: e.target.value
    });

  };

  const handleClaimSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/claims/create",
        {
          item: item._id,
          ...claimData
        }
      );

      toast.success("Claim Submitted");

      setClaimed(true);

      setShowForm(false);

      setClaimData({
        claimantName: "",
        color: "",
        brand: "",
        uniqueMark: ""
      });

    } catch (error) {

      console.log(error);

      toast.error("Claim Failed");

    }

  };

  if (!item) {

    return (

      <h1 className="
        text-center
        mt-20
        text-3xl
      ">

        Loading...

      </h1>

    );

  }

  return (

    <div className="
      min-h-screen
      bg-gray-100
      p-10
      flex
      justify-center
    ">

      <div className="
        bg-white
        rounded-2xl
        shadow-xl
        overflow-hidden
        max-w-4xl
        w-full
      ">

        {/* IMAGE */}

        <div className="relative">

          <img
            src={`http://localhost:5000/uploads/${item.image}`}
            alt={item.title}
            className="
              w-100px
              h-[250px] md:h-[500px]
              object-cover
            "
          />

          {/* LOST / FOUND TAG */}

          <div className="
            absolute
            top-5
            right-5
          ">

            <span className={`
              px-5
              py-2
              text-sm
              font-bold
              text-white
              shadow-md

              ${item.type === "lost"
                ? "bg-red-600"
                : "bg-blue-600"
              }
            `}>

              {item.type.toUpperCase()}

            </span>

          </div>

        </div>

        {/* CONTENT */}

        <div className="p-8">

          <div className="
            flex
            items-center
            justify-between
            mb-4
          ">

            <h1 className="
              text-2xl md:text-4xl
              font-bold
            ">

              {item.title}

            </h1>

            {item.status === "completed" &&
            item.type === "found" && (

              <div className="
                bg-green-600
                text-white
                px-5
                py-2
                text-sm
                font-semibold
                shadow-md
              ">

                Returned To Owner

              </div>

            )}

          </div>

          <p className="
            text-gray-700
            text-lg
            mb-6
          ">

            {item.description}

          </p>

          <div className="
            space-y-3
            text-lg
          ">

            <p>

              <span className="font-bold">
                Category:
              </span>{" "}

              {item.category}

            </p>

            <p>

              <span className="font-bold">
                Type:
              </span>{" "}

              {item.type}

            </p>

            <p>

              <span className="font-bold">
                Location:
              </span>{" "}

              {item.location}

            </p>

            <p>

              <span className="font-bold">
                Posted By:
              </span>{" "}

              {item.user}

            </p>

            <p>

              <span className="font-bold">
                Meeting Point:
              </span>{" "}

              {item.meetingPoint}

            </p>

            <p>

              <span className="font-bold">
                Allowed Time:
              </span>{" "}

              {item.meetingTime}

            </p>

          </div>

          {/* CLAIM SECTION ONLY FOR FOUND ITEMS */}

          {item.type === "found" && (

            <>

              <button
                disabled={
                  claimed ||
                  item.status === "completed"
                }
                onClick={() =>
                  setShowForm(true)
                }
                className={`
                  mt-8
                  text-white
                  px-6
                  py-3
                  rounded-lg
                  font-semibold
                  transition

                  ${(claimed ||
                    item.status === "completed")
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-black hover:bg-gray-800"
                  }
                `}
              >

                {item.status === "completed"
                  ? "Returned To Owner"
                  : claimed
                  ? "Claim Submitted"
                  : "Claim Item"
                }

              </button>

              {showForm &&
              item.status !== "completed" && (

                <form
                  onSubmit={handleClaimSubmit}
                  className="
                    mt-8
                    border-t
                    pt-6
                  "
                >

                  <h2 className="
                    text-2xl
                    font-bold
                    mb-4
                  ">

                    Claim Verification

                  </h2>

                  <input
                    type="text"
                    name="claimantName"
                    placeholder="Your Name"
                    value={claimData.claimantName}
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
                    name="color"
                    placeholder="Item Color"
                    value={claimData.color}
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
                    name="brand"
                    placeholder="Item Brand"
                    value={claimData.brand}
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
                    name="uniqueMark"
                    placeholder="Unique Identification Mark"
                    value={claimData.uniqueMark}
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
                      bg-blue-600
                      text-white
                      px-6
                      py-3
                      rounded-lg
                      hover:bg-blue-700
                      transition
                    "
                  >

                    Submit Claim

                  </button>

                </form>

              )}

            </>

          )}

        </div>

      </div>

    </div>

  );
}

export default ItemDetails;