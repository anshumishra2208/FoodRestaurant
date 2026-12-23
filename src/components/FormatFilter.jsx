import { useDispatch, useSelector } from "react-redux";
import { setFormat } from "../store/slices/filterSlice";

const formats = [
  { value: "", label: "All formats" },
  { value: "dine-in", label: "Dine-in" },
  { value: "delivery", label: "Delivery" },
  { value: "takeaway", label: "Takeaway" },
];



export default function FormatFilter() {
  const selectedFormat = useSelector((state)=>state.filter.format)
  const dispatch = useDispatch();
  return (
    <div className={`filter-row `}>
      {formats.map((format) => (
        <button className="filter-button" key={format.value} 
        onClick={(e) => {
          e.preventDefault();
          dispatch(setFormat(format.value))
        }}
        >
          {format.label}
        </button>
      ))}
    </div>
  );
}