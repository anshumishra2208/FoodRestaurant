
import { useEffect, useState } from "react";
import RestaurantList from "./components/RestaurantList.jsx";
import FormatFilter from "./components/FormatFilter.jsx";
import { useDispatch, useSelector } from "react-redux";
import { setCities, setCuisine, setIsPaid, setSort } from "./store/slices/filterSlice.js";

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const dispatch = useDispatch()
  const selectedFormat = useSelector((state) => state.filter.format)
  const selectedDelivery = useSelector((state) => state.filter.isPaid)
  const selectedCity = useSelector((state) => state.filter.city)
  const selectedCuisine = useSelector((state) => state.filter.cuisine)
  const selectedSort = useSelector((state) => state.filter.sort)
  async function fetchRestaurants() {

    const params = new URLSearchParams();

    if (selectedFormat !== "") {
      params.set("format", `eq.${selectedFormat}`)
    }
    if (selectedDelivery === "free") {
      params.set("deliveryFee", "eq.0")
    }
    if (selectedDelivery === "paid")
      params.set("deliveryFee", "gt.0")
    if (selectedCity) {
      params.set("city", `eq.${selectedCity}`)
    }
    if (selectedCuisine) {
      params.set("cuisine", `eq.${selectedCuisine}`)
    }
    if(selectedSort){
      params.set("order" , selectedSort)
    }

    const str = params.toString()

    let api = str ? `https://ntzrxnomzsnithysogav.supabase.co/functions/v1/restaurants?${str}` : "https://ntzrxnomzsnithysogav.supabase.co/functions/v1/restaurants"

    try {
      const response = await fetch(api);
      const data = await response.json();
      setRestaurants(data);
    } catch (error) {

    }

    setIsLoading(false);
  }

  useEffect(() => {
    fetchRestaurants();
  }, [selectedFormat, selectedDelivery, selectedCity, selectedCuisine , selectedSort]);

  function handleDelivery(delivery) {
    dispatch(setIsPaid(delivery))
  }

  function handleCity(city) {
    dispatch(setCities(city))
  }

  function handleCusine(cuisine) {
    dispatch(setCuisine(cuisine))
  }

  function handleSort(sort){
    dispatch(setSort(sort))
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">YOUR LOCAL FOOD GUIDE</p>
        <h1>Discover good food.</h1>
        <p>Find restaurants, cuisines and places to eat.</p>
      </header>

      <section className="content">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2>Restaurants</h2>
          </div>

          <span className="count">{restaurants.length} places</span>
        </div>

        <div className="filters">
          <div>
            <p className="filter-label">Search</p>
            <input type="text" placeholder="Search restaurants..." />
          </div>

          <div>
            <p className="filter-label">Date</p>
            <input type="date" />
          </div>

          <div>
            <p className="filter-label">Cuisine / Category</p>
            <select value={selectedCuisine} onChange={(e) => handleCusine(e.target.value)}>
              <option value="">All cuisines</option>
              <option value="Indian">Indian</option>
              <option value="Italian">Italian</option>
              <option value="Japanese">Japanese</option>
              <option value="Mexican">Mexican</option>
              <option value="Healthy">Healthy</option>
              <option value="South Indian">South Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Mughlai">Mughlai</option>
              <option value="American">American</option>
              <option value="Desserts">Desserts</option>
              <option value="Punjabi">Punjabi</option>
            </select>
          </div>

          <div>
            <p className="filter-label">Format</p>
            <FormatFilter />
          </div>

          <div>
            <p className="filter-label">Delivery</p>
            <select
              value={selectedDelivery}
              onChange={(e) => handleDelivery(e.target.value)}

            >
              <option value="">All</option>
              <option value="free">Free delivery</option>
              <option value="paid">Paid delivery</option>
            </select>
          </div>

          <div>
            <p className="filter-label">City</p>
            <select value={selectedCity} onChange={(e) => handleCity(e.target.value)}>
              <option value="">All cities</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Lucknow">Lucknow</option>
              <option value="Chandigarh">Chandigarh</option>
            </select>
          </div>
          <div>
            <p className="filter-label">Sort</p>
            <select value={selectedSort} onChange={(e)=> handleSort(e.target.value)}>
              <option value="">Default sorting</option>
              <option value="rating.desc">Rating: High to Low</option>
              <option value="rating.asc">Rating: Low to High</option>
              <option value="price.asc">Price: Low to High</option>
              <option value="name.asc">Name: A to Z</option>
            </select>
          </div>

          <button className="filter-button">Reset Filters</button>
        </div>

        <RestaurantList
          restaurants={restaurants}
          loading={isLoading}
        />
      </section>
    </main>
  );
}
