import { ReactNode } from "react";

type FormProps = {
    children: ReactNode;
} & React.InputHTMLAttributes<HTMLFormElement>;

export const Form = ({ children, ...props }: FormProps) => {
    return <form {...props}>{children}</form>;
};
