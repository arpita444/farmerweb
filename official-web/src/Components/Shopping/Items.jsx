import { items } from "./itemsData";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "./CartContext";

const Items = () => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [quantity, setQuantity] = useState({});

  const increase = (id) => {
    setQuantity({ ...quantity, [id]: (quantity[id] || 1) + 1 });
  };

  const decrease = (id) => {
    if ((quantity[id] || 1) > 1) {
      setQuantity({ ...quantity, [id]: quantity[id] - 1 });
    }
  };

  return (
    /* Main Page Wrapper: Forces black background in dark mode */
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
      
      {/* I have removed <Header /> from here. 
          The main Navbar from App.jsx will now be the only header visible.
      */}

      <div className="p-6 md:p-10">
        <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white uppercase tracking-wide">
          Our Fresh Products
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              /* Item Card: Forced navy-blue background #111827 */
              className="flex flex-col border border-gray-200 dark:!border-gray-800 rounded-lg overflow-hidden shadow-md !bg-white dark:!bg-[#111827] transition hover:shadow-xl"
            >
              {/* Product Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover cursor-pointer"
                onClick={() => navigate(`/item/${item.id}`)}
              />

              <div className="p-4 flex flex-col flex-grow">
                {/* Product Name: Forced white in dark mode */}
                <h3 className="font-bold text-lg text-gray-800 dark:!text-white uppercase">
                  {item.name}
                </h3>

                {/* Brand Green Price */}
                <p className="text-[#00a63e] dark:text-[#00c84b] font-bold text-xl mt-1">
                  ₹{item.price}
                </p>

                {/* Quantity Controls: Buttons turn dark gray in dark mode */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decrease(item.id)}
                    className="w-10 h-10 flex items-center justify-center !bg-gray-100 dark:!bg-gray-800 dark:!text-white rounded border border-gray-300 dark:border-gray-700"
                  >
                    −
                  </button>

                  <span className="w-6 text-center font-semibold dark:text-white">
                    {quantity[item.id] || 1}
                  </span>

                  <button
                    onClick={() => increase(item.id)}
                    className="w-10 h-10 flex items-center justify-center !bg-gray-100 dark:!bg-gray-800 dark:!text-white rounded border border-gray-300 dark:border-gray-700"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button: Matches FreshMitra Green */}
                <button
                  onClick={() =>
                    addToCart({ ...item, quantity: quantity[item.id] || 1 })
                  }
                  className="mt-5 w-full bg-[#00a63e] hover:bg-[#008c34] text-white font-bold py-3 rounded-lg transition-colors text-sm uppercase"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Items;