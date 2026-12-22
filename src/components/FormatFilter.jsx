const formats = [
  { value: '', label: 'All formats' },
  { value: 'dine-in', label: 'Dine-in' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'takeaway', label: 'Takeaway' },
];

export default function FormatFilter({ value, onChange }) {
  return <div className="filter-row" aria-label="Restaurant format">
    {formats.map(format => <button key={format.value} className={value === format.value ? 'filter-button selected' : 'filter-button'} onClick={() => onChange(format.value)}>{format.label}</button>)}
  </div>;
}
