import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div className="flex justify-between p-4 bg-blue-500 text-white">
      <Link to="/" className="font-bold">
        Shopping App
      </Link>

      <Link to="/cart">
        🛒 Cart: {cart.length}
      </Link>
    </div>
  );
}

export default Navbar;