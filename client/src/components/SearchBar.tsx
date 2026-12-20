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
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        className="w-64 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="rounded bg-slate-700 px-3 py-1.5 text-sm text-white" type="submit">
        Search
      </button>
    </form>
  );
}
