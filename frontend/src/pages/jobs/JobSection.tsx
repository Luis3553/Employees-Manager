import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { TableMenu } from "../../components/TableMenu";
import { LoadSpinner } from "../../components/LoadSpinner";
import { Table } from "../../components/Table";
import { Job, jobTableColumns } from "../constants";
import { JobFormModal } from "./JobFormModal";
import { Modal, Notification, toaster } from "rsuite";
import { deletes, get } from "../../api";
import { useAuth } from "../../auth";

export const JobSection = () => {
    const { token } = useAuth();
    const { isLoading, data: jobs, refetchWithSearch, setData } = useFetch<Job[]>("/jobs", token as string);
    const [showJobModal, setShowJobModal] = useState(false);

    // Form Mode
    const [isEditable, setIsEditable] = useState(false);

    // Id of job for Edit Mode
    const [selectedJob, setSelectedJob] = useState(null);

    const editJob = async (id: string) => {
        const job = await get(`/jobs/${id}`, token as string);
        setSelectedJob(job);
        setIsEditable(true);
        setShowJobModal(true);
    };

    const deleteJob = async (id: string) => {
        let deletedJob = await deletes(`/jobs/${id}`, token as string);
        if (!deletedJob) return;
        console.log(jobs);
        setData((jobs) => jobs.filter((job) => job.id !== id));
        toaster.push(<Notification type="success" header={`Job Deleted Successfully`} />, { placement: "bottomEnd", duration: 2000 });
    };

    const save = async (newJob: Job) => {
        setData((jobs) => [...jobs, newJob]);
        toaster.push(<Notification type="success" header="Job Saved Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const update = async (updatedJob: Job) => {
        setData((jobs) => jobs.map((job) => (job.job_id === updatedJob.job_id ? updatedJob : job)));
        toaster.push(<Notification type="success" header="Job Updated Successfully" />, { placement: "bottomEnd", duration: 2000 });
    };

    const closeModal = () => {
        setShowJobModal(false);
        setSelectedJob(null);
    };

    return (
        <>
            <Modal open={showJobModal} onClose={closeModal}>
                <JobFormModal show={showJobModal} onClose={closeModal} isEditable={isEditable} data={selectedJob} onSave={save} onUpdate={update} />
            </Modal>
            <div className="grid grid-rows-[auto_1fr] overflow-hidden h-full">
                <TableMenu
                    placeholder="Search for jobs..."
                    fetcherFn={refetchWithSearch}
                    openModalFn={() => {
                        setIsEditable(false);
                        setShowJobModal(true);
                    }}
                />

                <div className="h-full ">
                    {isLoading ? (
                        <div className="bg-white p-4 shadow-md rounded-md max-w-full">
                            <LoadSpinner />
                        </div>
                    ) : (
                        <div className="h-full border-separate overflow-clip rounded-xl flex flex-col bg-white p-4 shadow-md max-h-[calc(100vh-314.9px)]">
                            {Array.isArray(jobs) && jobs.length > 0 ? (
                                <>
                                    <Table onDelete={deleteJob} onEdit={editJob} columns={jobTableColumns} data={jobs} />
                                </>
                            ) : (
                                <div className="mx-auto mt-3">There's no jobs.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
