import { useState } from "react";
import PLANTS from "./data";
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    const existingItem = cart.find((item) => item.id === plant.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  }

  function updateQuantity(id, change) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div>
      <h1>Proper Plants 🌱</h1>

      <PlantList
        plants={PLANTS}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        updateQuantity={updateQuantity}
      />
    </div>
  );
}