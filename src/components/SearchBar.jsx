import { FiSearch, FiFilter } from "react-icons/fi";

const SearchBar = ({ onSearch, onFilterChange, currentFilter = "all" }) => {
  const categories = [
    { value: "all", label: "Semua Kategori" },
    { value: "Budidaya", label: "Budidaya" },
    { value: "Tangkap", label: "Tangkap" },
    { value: "Pengolahan", label: "Pengolahan & Pemasaran" },
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-sky-100 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Cari dokumen berdasarkan judul atau deskripsi..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="relative md:w-64">
          <FiFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          <select
            value={currentFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition appearance-none bg-white cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
