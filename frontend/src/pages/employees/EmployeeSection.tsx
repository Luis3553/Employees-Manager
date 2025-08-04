import { useEffect, useState } from "react";
import { LoadSpinner } from "../../components/LoadSpinner";
import { EmployeeFormModal } from "./EmployeeFormModal";
import { TableMenu } from "../../components/TableMenu";
import { Table } from "../../components/Table";
import { Employee, employeeTableColumns } from "../constants";
import { useFetch } from "../../hooks/useFetch";
import { deletes, get } from "../../api";
import { Modal, Notification, toaster } from "rsuite";
import { useAuth } from "../../auth";

export const EmployeeSection = () => {
    const { token } = useAuth();

    const { isLoading, data: employees, refetchWithSearch, setData } = useFetch<Employee[]>("/employees", token as string);

    // Modals Handling
    const [showEmployeeModal, setShowEmployeeModal] = useState(false);

    // Form Mode
    const [isEditable, setIsEditable] = useState(false);

    // Id of employee for Edit Mode
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    // States for jobs and departments
    const [jobs, setJobs] = useState<any[]>([]);
    const [departments, setDepartments] = useState<any[]>([]);

    // Fetch jobs and departments
    useEffect(() => {
        const fetchJobsAndDepartments = async () => {
            const jobsResponse = await get("/jobs", token as string);
            const departmentsResponse = await get("/departments", token as string);
            console.log(departmentsResponse);
            setJobs(jobsResponse.map((j: any) => ({ value: j.job_id, label: j.title })) || []);
            setDepartments(departmentsResponse.map((d: any) => ({ value: d.department_id, label: d.name })) || []);
        };

        fetchJobsAndDepartments();
    }, []);

    const editEmployee = async (id: string) => {
        const employee = await get(`/employees/${id}`, token as string);
        setSelectedEmployee(employee);
        setIsEditable(true);
        setShowEmployeeModal(true);
    };

    const deleteEmployee = async (id: string) => {
        let deletedEmployee = await deletes(`/employees/${id}`, token as string);
        if (!deletedEmployee) return;
        setData((employees) => employees.filter((employee) => employee.id !== id));
        toaster.push(<Notification type="success" header={`Employee Deleted Succesfully`} />, { placement: "bottomEnd", duration: 2000 });
    };

    const save = async (newEmployee: Employee) => {
        setData((employees) => [...employees, newEmployee]);
        toaster.push(<Notification type="success" header="Employee Saved Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const update = async (updatedEmployee: Employee) => {
        setData((employees) => employees.map((employee) => (employee.id === updatedEmployee.id ? updatedEmployee : employee)));
        toaster.push(<Notification type="success" header="Employee Updated Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const closeModal = () => {
        setShowEmployeeModal(false);
        setSelectedEmployee(null);
    };

    return (
        <>
            <Modal open={showEmployeeModal} onClose={closeModal}>
                <EmployeeFormModal
                    onUpdate={update}
                    onSave={save}
                    show={showEmployeeModal}
                    onClose={closeModal}
                    isEditable={isEditable}
                    jobs={jobs}
                    departments={departments}
                    data={selectedEmployee}
                />
            </Modal>

            <div className="grid grid-rows-[auto_1fr] overflow-hidden h-full">
                <TableMenu
                    placeholder="Search for employees..."
                    fetcherFn={refetchWithSearch}
                    openModalFn={() => {
                        setIsEditable(false);
                        setShowEmployeeModal(true);
                    }}
                />

                <div className="h-full ">
                    {isLoading ? (
                        <div className="bg-white p-4 shadow-md rounded-md max-w-full">
                            <LoadSpinner />
                        </div>
                    ) : (
                        <div className="h-full border-separate overflow-clip rounded-xl flex flex-col bg-white py-4 ps-6 pe-2 shadow-md max-h-[calc(100vh-314.9px)]">
                            {Array.isArray(employees) && employees.length > 0 ? (
                                <>
                                    <Table columns={employeeTableColumns} data={employees} onEdit={editEmployee} onDelete={deleteEmployee} />
                                </>
                            ) : (
                                <div className="mx-auto mt-3">There's no employees.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
