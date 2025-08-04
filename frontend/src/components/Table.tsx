import { CloseButton, Popover, PopoverButton, PopoverPanel } from "@headlessui/react";

interface Column {
    header: string;
    accessor: string;
}

interface TableProps {
    data: Record<string, any>[];
    columns: Column[];
    onDelete: (_id: string) => void;
    onEdit: (_id: string) => void;
}

export const Table: React.FC<TableProps> = ({ data, columns, onDelete, onEdit }) => {
    return (
        <>
            <div className="w-[97%]">
                <table className="w-full table-fixed">
                    <thead className="sticky top-0 bg-[var(--main-color)]/10">
                        <tr>
                            {columns.map((column) => (
                                <th className="p-2" key={column.accessor}>
                                    {column.header}
                                </th>
                            ))}
                            <th className="p-2 text-center">Acciones</th>
                        </tr>
                    </thead>
                </table>
            </div>

            <div className="overflow-y-auto custom-scrollbar-fix w-[99%]">
                <table className="w-full table-fixed">
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex + row.id} className="space-x-2 bg-white">
                                {columns.map((column) => (
                                    <td className="p-2 text-center" key={column.accessor}>
                                        {row[column.accessor] ?? "N/A"}
                                    </td>
                                ))}
                                <td className="px-2 py-3 text-center">
                                    <Popover className="relative">
                                        <PopoverButton className={"border border-gray-500 px-2 bg-[var(--main-color)] rounded-md cursor-pointer"}>
                                            <i className="mgc_menu_fill text-white"></i>
                                        </PopoverButton>
                                        <PopoverPanel anchor="bottom end" className="flex flex-col shadow-md bg-white rounded-sm p-2">
                                            <CloseButton
                                                onClick={() => onEdit(row.id)}
                                                className="hover:bg-[var(--main-color)] hover:text-white rounded-md ps-2 pe-7 py-1 flex items-center gap-2 cursor-pointer">
                                                <i className="mgc_pencil_2_fill"></i> Edit
                                            </CloseButton>
                                            <CloseButton
                                                onClick={() => onDelete(row.id)}
                                                className="hover:bg-[var(--secondary-color)] hover:text-white rounded-md ps-2 pe-7 py-1 flex items-center gap-2 cursor-pointer">
                                                <i className="mgc_delete_2_fill"></i> Delete
                                            </CloseButton>
                                        </PopoverPanel>
                                    </Popover>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};
