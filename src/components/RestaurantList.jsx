export default function RestaurantList({ restaurants, loading }) {
  if (loading) return <p className="message">Loading restaurants...</p>;

  if (!restaurants.length) return <p className="message">No restaurants found.</p>;

  return (
    <div className="restaurant-grid">
      {restaurants.map((restaurant) => (
        <article className="restaurant-card" key={restaurant.id}>
          <div className="card-top">
            <span className="cuisine">{restaurant.cuisine}</span>
            <span className="rating">★ {restaurant.rating}</span>
          </div>

          <h2>{restaurant.name}</h2>
          <p>{restaurant.description}</p>

          <div className="card-meta">
            <span>{restaurant.city}</span>
            <span>{restaurant.format}</span>
            <span>
              {restaurant.deliveryFee === 0
                ? "Free delivery"
                : `Delivery ₹${restaurant.deliveryFee}`}
            </span>
          </div>

          <p>{restaurant.available_on}</p>
        </article>
      ))}
    </div>
  );
}