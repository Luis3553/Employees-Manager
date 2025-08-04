import { useState } from "react";

export const Search = ({ onChange, placeholder }: { onChange: (v: string) => void; placeholder: string }) => {
    const [search, setSearch] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        onChange(e.target.value);
    };

    return (
        <div className="flex items-center gap-2 border-2 border-gray-300 rounded-md p-2">
            <input placeholder={placeholder} value={search} type="text" onChange={handleChange} className="outline-none text-gray-800" />
            <i className="mgc_search_3_line text-2xl text-gray-500"></i>
        </div>
    );
};
