import { Modal } from "rsuite";
import { ModalProps } from "../constants";
import { Form } from "../../components/Form";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { create, update } from "../../api";
import { useAuth } from "../../auth";

export const JobFormModal = ({ onClose, isEditable, data, onSave, onUpdate }: ModalProps) => {
    const { token } = useAuth();
    const [IsSaving, setIsSaving] = useState(false);
    const { register, handleSubmit } = useForm({
        defaultValues: {
            title: data ? data.title : "",
            min_salary: data ? data.min_salary : 0,
            max_salary: data ? data.max_salary : 0,
        },
    });

    const onSubmit = async (formData: any) => {
        try {
            setIsSaving(true);
            let response;
            if (isEditable) {
                response = await update(`/jobs/${data.id}`, formData, token as string);
                if (response !== null) {
                    onUpdate && onUpdate(response);
                    onClose();
                }
            } else {
                response = await create("/jobs", formData, token as string);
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
                <Modal.Title>Create New Job</Modal.Title>
            </Modal.Header>
            <Form className="p-1" onSubmit={handleSubmit(onSubmit)}>
                <Modal.Body className="p-1">
                    <Input {...register("title")} label="Title" type="text" />
                    <Input {...register("min_salary")} label="Min Salary" type="number" />
                    <Input {...register("max_salary")} label="Max Salary" type="number" />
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
