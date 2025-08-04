import "./App.css";
import { Footer } from "./components/Footer";
import { Content } from "./components/Content";
import { TabGroup } from "@headlessui/react";
import { Header } from "./components/Header";
import { useState } from "react";
import { AuthProvider, useAuth } from "./auth";
import { AuthGate } from "./pages/auth/AuthGate";

function App() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const { user } = useAuth();

    return (
        <>
            {!user ? (
                <div className="h-screen flex justify-center items-center">
                    <AuthGate />
                </div>
            ) : (
                <div className="w-full grid grid-rows-[1fr_auto] h-full mx-auto max-w-4xl px-4">
                    <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex} className="grid grid-rows-[auto_1fr]">
                        <Header selectedTab={selectedIndex} />
                        <Content selectedTab={selectedIndex} />
                    </TabGroup>
                    <Footer />
                </div>
            )}
        </>
    );
}

export default App;
