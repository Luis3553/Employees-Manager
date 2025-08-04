import { TabPanel, TabPanels, Transition } from "@headlessui/react";
import { EmployeeSection } from "../pages/employees/EmployeeSection";
import { DepartmentSection } from "../pages/departments/DepartmentSection";
import { JobSection } from "../pages/jobs/JobSection";

export const Content = ({ selectedTab }: { selectedTab: number }) => {
    const sections = [<EmployeeSection />, <DepartmentSection />, <JobSection />];

    return (
        <TabPanels className={"h-full"}>
            {sections.map((section, index) => (
                <TabPanel key={index} className={"h-full"}>
                    <Transition
                        className={"p-4 h-full"}
                        appear
                        show={selectedTab === index}
                        enter="transition-opacity duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity duration-300"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                        as={"div"}>
                        {section}
                    </Transition>
                </TabPanel>
            ))}
        </TabPanels>
    );
};
