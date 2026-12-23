
import { useEffect, useState } from "react";
import RestaurantList from "./components/RestaurantList.jsx";
import FormatFilter from "./components/FormatFilter.jsx";
import { useSelector } from "react-redux";

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const selectedFormat = useSelector((state) => state.filter.format)
  console.log(selectedFormat);

  console.log(selectedFormat);
  async function fetchRestaurants() {

    let api = "https://ntzrxnomzsnithysogav.supabase.co/functions/v1/restaurants"
    if (selectedFormat !== "All formats" && selectedFormat !== "") {
      api = `https://ntzrxnomzsnithysogav.supabase.co/functions/v1/restaurants?format=eq.${selectedFormat}`
    }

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
  }, [selectedFormat]);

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
            <select>
              <option value="">All cuisines</option>
            </select>
          </div>

          <div>
            <p className="filter-label">Format</p>
            <FormatFilter />
          </div>

          <div>
            <p className="filter-label">Delivery</p>
            <select>
              <option value="">All</option>
              <option value="free">Free delivery</option>
              <option value="paid">Paid delivery</option>
            </select>
          </div>

          <div>
            <p className="filter-label">City</p>
            <select>
              <option value="">All cities</option>
            </select>
          </div>

          <div>
            <p className="filter-label">Sort</p>
            <select>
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
