import { forwardRef } from "react";

// Example of Select component using forwardRef
export const Select = forwardRef<HTMLSelectElement, { label: string; options: { value: string; label: string }[]; name: string }>(({ label, options, name, ...rest }, ref) => {
    return (
        <div className="mb-4">
            <label htmlFor={name} className="block mb-2 font-medium text-sm">
                {label}
            </label>
            <div className="relative">
                <select
                    id={name}
                    name={name}
                    ref={ref}
                    className="w-full appearance-none px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white text-gray-900 pr-10"
                    {...rest}>
                    {options.map((opt, index) => (
                        <option key={`opt.value-${index}`} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                    <i className="mgc_down_line text-lg" />
                </span>
            </div>
        </div>
    );
});

Select.displayName = "Select"; // Optional for debugging
