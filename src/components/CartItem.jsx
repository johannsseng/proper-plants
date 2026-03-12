export default function CartItem({ item, updateQuantity }) {
  return (
    <div className="cart-item">
      <span>
        {item.image} {item.name}
      </span>

      <button onClick={() => updateQuantity(item.id, -1)}>
        -
      </button>

      <span>{item.quantity}</span>

      <button onClick={() => updateQuantity(item.id, 1)}>
        +
      </button>
    </div>
  );
}