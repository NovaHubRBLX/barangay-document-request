import { useState } from "react";

interface Props {
  placeholder: string;
  onSearch: (text: string) => void;
}

// Search runs when the user presses Enter or clicks Search.
export default function SearchBar({ placeholder, onSearch }: Props) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(text.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="filters">
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn" type="submit">
        Search
      </button>
    </form>
  );
}
