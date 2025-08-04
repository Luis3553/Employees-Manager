import { useState } from "react";
import { useAuth } from "../../auth";

export const Login = ({ switchToRegister }: { switchToRegister: () => void }) => {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            await login(email, password);
            alert("Login exitoso");
        } catch {
            alert("Credenciales inválidas");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-md space-y-4">
                <h2 className="text-2xl font-bold text-center">Iniciar Sesión</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full ring-1 ring-[var(--main-color)] p-2 rounded bg-white/20 border border-white/20 focus:outline-none"
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full ring-1 ring-[var(--main-color)] p-2 rounded bg-white/20 border border-white/20 focus:outline-none"
                />
                <button onClick={handleLogin} className="cursor-pointer w-full py-2 rounded bg-[var(--main-color)] hover:bg-opacity-80 text-white font-semibold">
                    Iniciar sesión
                </button>
                <button onClick={switchToRegister} className="text-sm text-center underline hover:cursor-pointer">
                    ¿No tienes cuenta? Regístrate
                </button>
            </div>
        </div>
    );
};
