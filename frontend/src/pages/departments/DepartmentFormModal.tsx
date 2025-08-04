import { Modal } from "rsuite";
import { Input } from "../../components/Input";
import { Form } from "../../components/Form";
import { Select } from "../../components/Select";
import { Button } from "../../components/Button";
import { ModalProps } from "../constants";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { create, update } from "../../api";
import { useAuth } from "../../auth";

export const DepartmentFormModal = ({ onClose, isEditable, data, onSave, onUpdate, employees }: ModalProps) => {
    const { token } = useAuth();
    const [IsSaving, setIsSaving] = useState(false);
    const { register, handleSubmit } = useForm({
        defaultValues: {
            name: data ? data.name : "",
            location: data ? data.location : "",
            head_id: data ? data.head_id : employees.length > 0 ? employees[0].value : "",
        },
    });
    console.log(employees);

    const onSubmit = async (formData: any) => {
        try {
            setIsSaving(true);
            formData.head_id = Number(formData.head_id);
            let response;
            if (isEditable) {
                response = await update(`/departments/${data.id}`, formData, token as string);
                if (response !== null) {
                    onUpdate && onUpdate(response);
                    onClose();
                }
            } else {
                response = await create("/departments", formData, token as string);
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
                <Modal.Title>{isEditable ? "Edit" : "Create New"} Department</Modal.Title>
            </Modal.Header>
            <Form className="p-1" onSubmit={handleSubmit(onSubmit)}>
                <Modal.Body className="p-1">
                    <Input {...register("name")} label="Name" type="text" />
                    <Input {...register("location")} label="Location" type="text" />
                    <Select {...register("head_id")} label="Head " options={employees} />
                </Modal.Body>
                <Modal.Footer>
                    <div className="flex justify-between">
                        <Button type="button" style="secondary" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button type="submit" style="primary" loading={IsSaving}>
                            Guardar
                        </Button>
                    </div>
                </Modal.Footer>
            </Form>
        </>
    );
};
