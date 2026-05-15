import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Admin() {

  const [pendingItems, setPendingItems] = useState([]);
  const [approvedItems, setApprovedItems] = useState([]);
  const [rejectedItems, setRejectedItems] = useState([]);
  const [claims, setClaims] = useState([]);

  useEffect(() => {

    fetchAllItems();

  }, []);

  const fetchAllItems = async () => {

    try {

      const pendingRes = await axios.get(
        "http://localhost:5000/api/items/pending"
      );

      const approvedRes = await axios.get(
        "http://localhost:5000/api/items/approved"
      );

      const rejectedRes = await axios.get(
        "http://localhost:5000/api/items/rejected"
      );

      const claimsRes = await axios.get(
        "http://localhost:5000/api/claims"
      );

      setPendingItems(pendingRes.data);
      setApprovedItems(approvedRes.data);
      setRejectedItems(rejectedRes.data);
      setClaims(claimsRes.data);

    } catch (error) {

      console.log(error);

    }

  };

  const approveItem = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/items/approve/${id}`
      );

      toast.success("Item Approved");

      fetchAllItems();

    } catch (error) {

      console.log(error);

    }

  };

  const rejectItem = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/items/reject/${id}`
      );

      toast.error("Item Rejected");

      fetchAllItems();

    } catch (error) {

      console.log(error);

    }

  };

  const completeItem = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/items/complete/${id}`
      );

      toast.success("Item Returned To Owner");

      fetchAllItems();

    } catch (error) {

      console.log(error);

    }

  };

  const renderItems = (
    items,
    showButtons = false
  ) => (

    <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
      gap-6
    ">

      {items.map((item) => (

        <div
          key={item._id}
          className="
            relative
            bg-white
            rounded-xl
            shadow-md
            overflow-hidden
          "
        >

          <img
            src={`http://localhost:5000/uploads/${item.image}`}
            alt={item.title}
            className="
              w-full
              h-56
              object-cover
            "
          />

          <div className="
            absolute
            top-4
            right-4
          ">

            <span className={`
              px-4
              py-1
              text-sm
              font-bold
              text-white
              shadow-md

              ${item.type.toLowerCase() === "lost"
                ? "bg-red-600"
                : "bg-blue-600"
              }
            `}>

              {item.type.toUpperCase()}

            </span>

          </div>

          <div className="p-5">

            <h2 className="
              text-2xl
              font-bold
              mb-2
            ">

              {item.title}

            </h2>

            <p className="
              text-gray-600
              mb-4
            ">

              {item.description}

            </p>

            <p className="mb-1">

              <span className="font-semibold">
                Category:
              </span>{" "}

              {item.category}

            </p>

            <p>

              <span className="font-semibold">
                Location:
              </span>{" "}

              {item.location}

            </p>

            {showButtons && (

              <div className="
                mt-5
                flex
                gap-3
              ">

                <button
                  onClick={() =>
                    approveItem(item._id)
                  }
                  className="
                    bg-green-600
                    text-white
                    px-4
                    py-2
                    rounded-lg
                    hover:bg-green-700
                    transition
                  "
                >

                  Approve

                </button>

                <button
                  onClick={() =>
                    rejectItem(item._id)
                  }
                  className="
                    bg-red-600
                    text-white
                    px-4
                    py-2
                    rounded-lg
                    hover:bg-red-700
                    transition
                  "
                >

                  Reject

                </button>

              </div>

            )}

          </div>

        </div>

      ))}

    </div>

  );

  return (

    <div className="
      min-h-screen
      bg-gray-200
      p-6
    ">

      <div className="
        bg-white
        rounded-3xl
        shadow-xl
        p-8
      ">

        {/* MAIN TITLE */}

        <h1 className="
          text-3xl md:text-5xl
          font-extrabold
          text-center
          mb-4
        ">

          Admin Dashboard

        </h1>

        <div className="
          flex
          justify-center
          mb-10
        ">

          <div className="
            w-16
            h-1
            bg-blue-500
            rounded-full
          "></div>

        </div>

        {/* PENDING */}

        <div className="
          mb-16
          border
          border-yellow-300
          bg-yellow-50
          rounded-2xl
          p-6
        ">

          <div className="
            flex
            items-center
            justify-center
            gap-6
            mb-10
          ">

            <div className="
              h-[2px]
              w-40
              bg-yellow-400
            "></div>

            <div className="
              bg-white
              border
              border-yellow-300
              text-yellow-600
              px-8
              py-3
              rounded-full
              text-2xl
              font-bold
              shadow-sm
            ">

              Pending Items

            </div>

            <div className="
              h-[2px]
              w-40
              bg-yellow-400
            "></div>

          </div>

          {renderItems(
            pendingItems,
            true
          )}

        </div>

        {/* APPROVED */}

        <div className="
          mb-16
          border
          border-blue-300
          bg-blue-50
          rounded-2xl
          p-6
        ">

          <div className="
            flex
            items-center
            justify-center
            gap-6
            mb-10
          ">

            <div className="
              h-[2px]
              w-40
              bg-blue-400
            "></div>

            <div className="
              bg-white
              border
              border-blue-300
              text-blue-600
              px-8
              py-3
              rounded-full
              text-2xl
              font-bold
              shadow-sm
            ">

              Approved Items

            </div>

            <div className="
              h-[2px]
              w-40
              bg-blue-400
            "></div>

          </div>

          {renderItems(approvedItems)}

        </div>

        {/* REJECTED */}

        <div className="
          border
          border-red-300
          bg-red-50
          rounded-2xl
          p-6
        ">

          <div className="
            flex
            items-center
            justify-center
            gap-6
            mb-10
          ">

            <div className="
              h-[2px]
              w-40
              bg-red-400
            "></div>

            <div className="
              bg-white
              border
              border-red-300
              text-red-600
              px-8
              py-3
              rounded-full
              text-2xl
              font-bold
              shadow-sm
            ">

              Rejected Items

            </div>

            <div className="
              h-[2px]
              w-40
              bg-red-400
            "></div>

          </div>

          {renderItems(rejectedItems)}

        </div>

        {/* CLAIM REQUESTS */}

        <div className="
          mt-16
          border
          border-green-300
          bg-green-50
          rounded-2xl
          p-6
        ">

          <div className="
            flex
            items-center
            justify-center
            gap-6
            mb-10
          ">

            <div className="
              h-[2px]
              w-40
              bg-green-400
            "></div>

            <div className="
              bg-white
              border
              border-green-300
              text-green-600
              px-8
              py-3
              rounded-full
              text-2xl
              font-bold
              shadow-sm
            ">

              Claim Requests

            </div>

            <div className="
              h-[2px]
              w-40
              bg-green-400
            "></div>

          </div>

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          ">

            {claims.map((claim) => (

            <div
              key={claim._id}
              className="
                bg-white
                rounded-2xl
                shadow-md
                overflow-hidden
              "
            >

              <img
                src={`http://localhost:5000/uploads/${claim.item?.image}`}
                alt={claim.item?.title}
                className="
                  w-full
                  h-52
                  object-cover
                "
              />

              <div className="p-5">

                <h2 className="
                  text-2xl
                  font-bold
                  mb-4
                ">

                  {claim.item?.title}

                </h2>

                <p className="mb-2">

                  <span className="font-semibold">
                    Claimant:
                  </span>{" "}

                  {claim.claimantName}

                </p>

                <p className="mb-2">

                  <span className="font-semibold">
                    Color:
                  </span>{" "}

                  {claim.answers?.color}

                </p>

                <p className="mb-2">

                  <span className="font-semibold">
                    Brand:
                  </span>{" "}

                  {claim.answers?.brand}

                </p>

                <p className="mb-5">

                  <span className="font-semibold">
                    Unique Mark:
                  </span>{" "}

                  {claim.answers?.uniqueMark}

                </p>

                <button
                  onClick={() =>
                    completeItem(claim.item?._id)
                  }
                  className="
                    bg-green-600
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    hover:bg-green-700
                    transition
                  "
                >

                  Mark Returned

                </button>

              </div>

            </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
}

export default Admin;