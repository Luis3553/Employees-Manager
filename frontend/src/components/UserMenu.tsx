import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useAuth } from "../auth";

export const UserMenu = () => {
    const { logout } = useAuth();
    return (
        <div className="relative inline-block">
            <Menu>
                <MenuButton className="focus:outline-none">
                    <i className="mgc_user_4_fill text-5xl text-[var(--main-color)] hover:text-[var(--main-color)]/80 cursor-pointer shadow-md rounded-full" />
                </MenuButton>

                <MenuItems
                    anchor="bottom end"
                    className="z-50 mt-2 w-28 rounded-xl border border-white/10 bg-white p-1 text-sm text-gray-700 shadow-lg data-[closed]:scale-95 data-[closed]:opacity-0 focus:outline-none">
                    <MenuItem>
                        {({ focus }) => (
                            <button
                                onClick={logout}
                                className={`group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 transition-colors cursor-pointer ${focus ? "bg-black/10" : ""}`}>
                                Salir
                            </button>
                        )}
                    </MenuItem>
                </MenuItems>
            </Menu>
        </div>
    );
};
