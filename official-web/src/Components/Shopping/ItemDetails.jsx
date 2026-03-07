import { useParams } from "react-router-dom";
import { items } from "./itemsData";
import { useContext, useState } from "react";
import { CartContext } from "./CartContext";

const ItemDetails = () => {
  const { id } = useParams();
  const item = items.find(i => i.id === Number(id));
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  if (!item) {
    return <h2>Item not found</h2>;
  }

  return (
    <div style={{padding:"30px"}}>
      <img src={item.image} alt={item.name} width="300"/>

      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <h3>₹{item.price}</h3>

      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(Number(e.target.value))}
      />

      <button onClick={() => addToCart(item)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ItemDetails;