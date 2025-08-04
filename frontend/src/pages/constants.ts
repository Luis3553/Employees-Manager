export const BASE_URL = "http://127.0.0.1:8000/api";

export const genders = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
];

export const status = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

export const employeeTableColumns = [
    { header: "Name", accessor: "name" },
    { header: "Department", accessor: "department" },
    { header: "Job", accessor: "job" },
    { header: "Salary", accessor: "salary" },
];

export const departmentTableColumns = [
    { header: "Name", accessor: "name" },
    { header: "Location", accessor: "location" },
    { header: "Head", accessor: "head" },
];

export const jobTableColumns = [
    { header: "Title", accessor: "title" },
    { header: "Minimum Salary", accessor: "min_salary" },
    { header: "Maximum Salary", accessor: "max_salary" },
];

export type Employee = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    hire_date: string;
    job_id: string;
    department_id: string;
    salary: string;
    status: string;
    gender: string;
};

export type Department = {
    id: string;
    department_id: string;
    name: string;
    location: string;
    head: number;
};

export type Job = {
    id: string;
    job_id: string | number;
    title: string;
    min_salary: number;
    max_salary: number;
};

export type ModalProps = {
    show: boolean;
    onClose: () => void;
    isEditable: boolean;
    data: any;
    onSave: (data: any) => void;
    onUpdate: (data: any) => void;
    jobs?: any;
    departments?: any;
    employees?: any;
};
