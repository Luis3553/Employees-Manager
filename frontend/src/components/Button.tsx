import { ReactNode } from "react";

type ButtonProps = {
    style: "primary" | "secondary";
    children: ReactNode;
    loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ style, children, loading, ...props }: ButtonProps) => {
    const cssStyle = style === "primary" ? "bg-[var(--main-color)] text-white" : "bg-gray-500 text-white";

    return (
        <button
            {...props}
            className={`px-4 disabled:bg-[var(--main-color)]/50 ${loading ? "cursor-wait" : "cursor-pointer"} py-2 rounded ${cssStyle}`}
            style={{ fontWeight: "bold" }}
            disabled={loading}>
            {children}
        </button>
    );
};
