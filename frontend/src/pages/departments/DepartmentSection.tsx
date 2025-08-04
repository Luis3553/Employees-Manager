import { useEffect, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { DepartmentFormModal } from "./DepartmentFormModal";
import { TableMenu } from "../../components/TableMenu";
import { LoadSpinner } from "../../components/LoadSpinner";
import { Table } from "../../components/Table";
import { Department, departmentTableColumns } from "../constants";
import { deletes, get } from "../../api";
import { Modal, Notification, toaster } from "rsuite";
import { useAuth } from "../../auth";

export const DepartmentSection = () => {
    const { token } = useAuth();

    const { isLoading, data: departments, refetchWithSearch, setData } = useFetch<Department[]>("/departments", token as string);
    const [showDepartmentModal, setShowDepartmentModal] = useState(false);

    // Employees to select head id of department
    const [employees, setEmployees] = useState([]);
    // Fetch employees
    useEffect(() => {
        const fetchJobsAndDepartments = async () => {
            const employees = await get("/employees", token as string);
            setEmployees(employees.map((e: any) => ({ value: e.employee_id, label: e.name })) || []);
        };

        fetchJobsAndDepartments();
    }, []);

    // Form Mode
    const [isEditable, setIsEditable] = useState(false);

    // Id of department for Edit Mode
    const [selectedDepartment, setSelectedDepartment] = useState(null);

    const editDepartment = async (id: string) => {
        const department = await get(`/departments/${id}`, token as string);
        setSelectedDepartment(department);
        setIsEditable(true);
        setShowDepartmentModal(true);
    };

    const deleteDepartment = async (id: string) => {
        let deletedDepartment = await deletes(`/departments/${id}`, token as string);
        if (!deletedDepartment) return;
        setData((departments) => departments.filter((department) => department.id !== id));
        toaster.push(<Notification type="success" header={`Department Deleted Successfully`} />, { placement: "bottomEnd", duration: 2000 });
    };

    const save = async (newDepartment: Department) => {
        setData((departments) => [...departments, newDepartment]);
        toaster.push(<Notification type="success" header="Department Saved Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const update = async (updatedDepartment: Department) => {
        setData((departments) => departments.map((department) => (department.id === updatedDepartment.id ? updatedDepartment : department)));
        toaster.push(<Notification type="success" header="Department Updated Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const closeModal = () => {
        setShowDepartmentModal(false);
        setSelectedDepartment(null);
    };

    return (
        <>
            <Modal open={showDepartmentModal} onClose={closeModal}>
                <DepartmentFormModal
                    employees={employees}
                    onSave={save}
                    onUpdate={update}
                    show={showDepartmentModal}
                    onClose={closeModal}
                    isEditable={isEditable}
                    data={selectedDepartment}
                />
            </Modal>
            <div className="grid grid-rows-[auto_1fr] overflow-hidden h-full">
                <TableMenu
                    placeholder="Search for departments..."
                    fetcherFn={refetchWithSearch}
                    openModalFn={() => {
                        setIsEditable(false);
                        setShowDepartmentModal(true);
                    }}
                />

                <div className="h-full ">
                    {isLoading ? (
                        <div className="bg-white p-4 shadow-md rounded-md max-w-full">
                            <LoadSpinner />
                        </div>
                    ) : (
                        <div className="h-full border-separate overflow-clip rounded-xl flex flex-col bg-white p-4 shadow-md max-h-[calc(100vh-314.9px)]">
                            {Array.isArray(departments) && departments.length > 0 ? (
                                <>
                                    <Table onEdit={editDepartment} onDelete={deleteDepartment} columns={departmentTableColumns} data={departments} />
                                </>
                            ) : (
                                <div className="mx-auto mt-3">There's no departments.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
