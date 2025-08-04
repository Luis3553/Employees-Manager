import { Tab, TabList } from "@headlessui/react";
import { UserMenu } from "./UserMenu";
import { useEffect, useRef, useState } from "react";

const menus = [
    { name: "Employees", icon: "mgc_group_2_fill" },
    { name: "Departments", icon: "mgc_department_line" },
    { name: "Jobs", icon: "mgc_briefcase_line" },
];

export const Header = ({ selectedTab }: { selectedTab: number }) => {
    const tabListRef = useRef<HTMLDivElement>(null);
    const [indicatorX, setIndicatorX] = useState(0);

    useEffect(() => {
        const tabList = tabListRef.current;
        if (!tabList) return;

        const tabElements = tabList.querySelectorAll("button");
        const selected = tabElements[selectedTab] as HTMLElement;

        if (selected) {
            const selectedCenter = selected.offsetLeft + selected.offsetWidth / 2;
            const offset = selectedCenter - 48;
            setIndicatorX(offset);
        }
    }, [selectedTab]);

    return (
        <div className="flex justify-between items-center mt-8">
            <TabList ref={tabListRef} className="bg-[var(--main-color)] ps-4 pe-10 py-2 flex gap-20 relative rounded-2xl shadow-md">
                {menus.map((menu, index: number) => (
                    <Tab key={menu.name} className={`outline-none flex group z-10 flex-col items-center text-white font-semibold text-md cursor-pointer`}>
                        <i
                            className={
                                menu.icon + (selectedTab == index ? " -translate-y-5" : "") + " text-2xl relative group-hover:animate-wiggle transition-all duration-300"
                            }></i>
                        {menu.name}
                    </Tab>
                ))}
                <div
                    id="tab-selected-menu-hover-container"
                    className={`bg-[var(--main-color)] size-16 rounded-full absolute -top-8 border-8 border-[#eae8e5] transition-all duration-200`}
                    style={{ transform: `translateX(${indicatorX}px)` }}></div>
            </TabList>
            <UserMenu />
        </div>
    );
};
