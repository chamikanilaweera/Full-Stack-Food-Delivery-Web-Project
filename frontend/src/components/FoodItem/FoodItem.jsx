import React, { useContext } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  const itemCount = cartItems[id] || 0;

  return (
    <div className="food-item">
      <div className="food-item-img-container">

        {/* Food image */}
        <img className="food-item-img" src={image} alt={name} />

        {/* If item exists in cart show counter */}
        {itemCount > 0 ? (
          <div className="food-item-counter">

            {/* Minus */}
            <img
              className="minus"
              src={assets.remove_icon_red}
              onClick={() => removeFromCart(id)}
              alt="remove"
            />

            {/* Count */}
            <p>{itemCount}</p>

            {/* Plus */}
            <img
              className="add-icon"
              src={assets.add_icon_green}
              onClick={() => addToCart(id)}
              alt="add"
            />
          </div>
        ) : (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="add"
          />
        )}
      </div>

      {/* Food info */}
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>

        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
