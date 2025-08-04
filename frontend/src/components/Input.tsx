import { forwardRef } from "react";
type InputTypeProps = {
    label: string;
    name: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

// Wrap the Input component with forwardRef to allow it to accept refs
export const Input = forwardRef<HTMLInputElement, InputTypeProps>(({ label, name, ...rest }, ref) => {
    return (
        <div className="mb-4">
            <label htmlFor={name} className="block mb-2 font-medium text-sm">
                {label}
            </label>
            <input
                id={name}
                name={name}
                ref={ref} // Forward the ref here
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md hover:ring-2 hover:ring-[var(--main-color)]/20 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)]/20 focus:border-[var(--main-color)]/20 transition"
                {...rest}
            />
        </div>
    );
});

Input.displayName = "Input"; // Optional, to give the component a name for debugging purposes
