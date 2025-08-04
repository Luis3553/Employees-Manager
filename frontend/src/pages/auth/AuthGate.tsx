import { useState } from "react";
import { Register } from "./Register";
import { Login } from "./Login";

export const AuthGate = () => {
    const [view, setView] = useState<"login" | "register">("login");

    return view === "login" ? <Login switchToRegister={() => setView("register")} /> : <Register switchToLogin={() => setView("login")} />;
};
