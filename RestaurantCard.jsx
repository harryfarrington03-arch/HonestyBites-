import React from "react";
import "./RestaurantCard.css";

function RestaurantCard({
  name,
  cuisine,
  rating,
  imageUrl,
  imageAlt,
  className = ""
}) {
  const displayRating =
    rating === null || rating === undefined
      ? "N/A"
      : Number.isFinite(rating)
        ? rating.toFixed(1)
        : rating;

  const ratingLabel =
    displayRating === "N/A" ? "Not rated" : `Rated ${displayRating} out of 5`;

  const rootClassName = ["restaurant-card", className]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={rootClassName}>
      <div className="restaurant-card__image-wrapper">
        <img
          className="restaurant-card__image"
          src={imageUrl}
          alt={imageAlt || name || "Restaurant photo"}
          loading="lazy"
        />
      </div>
      <div className="restaurant-card__body">
        <h3 className="restaurant-card__name">{name}</h3>
        <p className="restaurant-card__cuisine">{cuisine}</p>
        <div className="restaurant-card__rating" aria-label={ratingLabel}>
          <svg
            className="restaurant-card__star"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 3.5l2.76 5.6 6.18.9-4.47 4.36 1.06 6.16L12 17.8l-5.53 2.92 1.06-6.16L3.06 10l6.18-.9L12 3.5z" />
          </svg>
          <span>{displayRating}</span>
        </div>
      </div>
    </article>
  );
}

export default RestaurantCard;
