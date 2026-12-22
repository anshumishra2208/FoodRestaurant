
import { useEffect, useState } from 'react';
import { getRestaurants } from './api/restaurants.js';
import FormatFilter from './components/FormatFilter.jsx';
import RestaurantList from './components/RestaurantList.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { setFormat } from './store/slices/filterSlice.js';

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);;
  const dispatch = useDispatch()

  const selectedFormat = useSelector((state)=>state.filter);

  function handleFormatChange(format) {
    dispatch(setFormat(format))
    console.log('Selected format:', format);
  }


  useEffect(() => {
    async function fetchRestaurants() {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.log(error);
      }

      setIsLoading(false);
    }

    fetchRestaurants();
  }, []);

  const visibleRestaurants = selectedFormat
    ? restaurants.filter(restaurant => restaurant.format === selectedFormat)
    : restaurants;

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
          <span className="count">{visibleRestaurants.length} places</span>
        </div>

        <p className="filter-label">Choose a format</p>

        <FormatFilter
          value={selectedFormat}
          onChange={handleFormatChange}
        />

        <RestaurantList
          restaurants={visibleRestaurants}
          loading={isLoading}
        />
      </section>
    </main>
  );
}
