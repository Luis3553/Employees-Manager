import { Modal } from "rsuite";
import { Input } from "../../components/Input";
import { Form } from "../../components/Form";
import { Select } from "../../components/Select";
import { Button } from "../../components/Button";
import { genders, ModalProps, status } from "../constants";
import { useForm } from "react-hook-form";
import { create, update } from "../../api";
import { useState } from "react";
import { useAuth } from "../../auth";

export const EmployeeFormModal = ({ onClose, isEditable, data, jobs, departments, onSave, onUpdate }: ModalProps) => {
    const { token } = useAuth();
    const [IsSaving, setIsSaving] = useState(false);
    const { register, handleSubmit } = useForm({
        defaultValues: {
            first_name: data ? data.first_name : "",
            last_name: data ? data.last_name : "",
            email: data ? data.email : "",
            phone: data ? data.phone : "",
            hire_date: data ? data.hire_date : new Date().toISOString().split("T")[0],
            job_id: data ? data.job_id : "",
            department_id: data ? data.department_id : "",
            salary: data ? data.salary : "",
            status: data ? data.status.toLowerCase() : "active",
            gender: data ? data.gender.toLowerCase() : "male",
        },
    });

    const onSubmit = async (formData: any) => {
        try {
            setIsSaving(true);
            let response;
            formData.job_id = Number(formData.job_id);
            formData.department_id = Number(formData.department_id);
            if (isEditable) {
                response = await update(`/employees/${data.id}`, formData, token as string);
                if (response !== null) {
                    onUpdate && onUpdate(response);
                    onClose();
                }
            } else {
                response = await create("/employees", formData, token as string);
                if (response !== null) {
                    onSave && onSave(response);
                    onClose();
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <Modal.Header>
                <Modal.Title>{isEditable ? "Edit" : "Create New"} Employee</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Body className="p-1 grid grid-cols-2 gap-x-4">
                    <Input {...register("first_name")} label="First Name" type="text" />
                    <Input {...register("last_name")} label="Last Name" type="text" />
                    <Input {...register("email")} label="Email" type="email" />
                    <Input {...register("phone")} label="Phone" type="text" />
                    <Input {...register("hire_date")} label="Hire Date" type="date" />
                    <Select {...register("job_id")} label="Job" options={jobs} />
                    <Select {...register("department_id")} label="Department" options={departments} />
                    <Input {...register("salary")} label="Salary" type="text" />
                    <Select {...register("status")} label="Status" options={status} />
                    <Select {...register("gender")} label="Gender" options={genders} />
                </Modal.Body>
                <Modal.Footer>
                    <div className="flex justify-between">
                        <Button type="button" style="secondary" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" style="primary" loading={IsSaving}>
                            Save
                        </Button>
                    </div>
                </Modal.Footer>
            </Form>
        </>
    );
};
