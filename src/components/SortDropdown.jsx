function SortDropdown({ onSort }) {
  return (
    <select
      onChange={(e) => onSort(e.target.value)}
      className="bg-secondary p-3 rounded-lg"
    >
      <option value="all">All Courses</option>
      <option value="low">Lowest Price</option>
      <option value="high">Highest Price</option>
    </select>
  )
}

export default SortDropdown