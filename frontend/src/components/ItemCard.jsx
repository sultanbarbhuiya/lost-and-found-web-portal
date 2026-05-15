import { Link } from "react-router-dom";

function ItemCard({ item }) {

  return (

    <Link to={`/item/${item._id}`}>

      <div className="
        relative
        bg-white
        rounded-xl
        shadow-md
        overflow-hidden
        hover:shadow-xl
        transition
      ">

        <img
          src={`http://localhost:5000/uploads/${item.image}`}
          alt={item.title}
          className="
            w-stretch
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
            tracking-wide

            ${item.type === "lost"
              ? "bg-red-600"
              : "bg-blue-600"
            }
          `}>

            {item.type.toUpperCase()}

          </span>

        </div>

        <div className="p-4">

          <h2 className="
            text-2xl
            font-bold
            mb-2
          ">

            {item.title}

          </h2>

          <p className="
            text-gray-600
            mb-3
          ">

            {item.description}

          </p>

          <p className="mb-1">

            <span className="font-semibold">
              Category:
            </span>{" "}

            {item.category}

          </p>

          <p className="mb-1">

            <span className="font-semibold">
              Location:
            </span>{" "}

            {item.location}

          </p>

          <p className="mb-3">

            <span className="font-semibold">
              Posted By:
            </span>{" "}

            {item.user}

          </p>

          {item.status === "completed" &&
           item.type === "found" && (

            <div className="
              inline-block
              bg-green-600
              text-white
              px-4
              py-2
              rounded-full
              text-sm
              font-semibold
            ">

              Returned To Owner

            </div>

          )}

        </div>

      </div>

    </Link>

  );

}

export default ItemCard;