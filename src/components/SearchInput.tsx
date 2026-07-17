interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search by name, department or role..."
      value={value}
      // Updates parent state on EVERY keystroke (demo): no debounce, so the
      // whole dashboard re-renders for each character typed. This is what we
      // fix with debouncing.
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchInput;
