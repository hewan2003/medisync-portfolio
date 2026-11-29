'use client';

export default function Dropdown({ label, value, onChange, options }) {
  return (
    <div className="w-full max-w-xs">
      <label className="block text-sm font-medium text-gray-100 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="py-2 px-3 w-full bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select {label}</option>
        {options.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
