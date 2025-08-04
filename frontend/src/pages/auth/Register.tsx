import { useState } from "react";
import { useAuth } from "../../auth";

export const Register = ({ switchToLogin }: { switchToLogin: () => void }) => {
    const { register } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        try {
            await register(name, email, password);
            alert("Registro exitoso");
            switchToLogin();
        } catch {
            alert("Error al registrarse");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-md space-y-4">
                <h2 className="text-2xl font-bold text-center">Crear Cuenta</h2>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full ring-1 ring-[var(--main-color)] p-2 rounded bg-white/20 border border-white/20 focus:outline-none"
                />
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
                <button onClick={handleRegister} className=" cursor-pointer w-full py-2 rounded bg-[var(--main-color)] hover:bg-opacity-80 text-white font-semibold">
                    Registrarse
                </button>
                <button onClick={switchToLogin} className="text-sm text-center underline hover:cursor-pointer">
                    ¿Ya tienes cuenta? Inicia sesión
                </button>
            </div>
        </div>
    );
};
