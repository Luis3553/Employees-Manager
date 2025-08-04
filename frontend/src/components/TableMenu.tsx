import { Search } from "./Search";

interface TableMenuProps {
    fetcherFn: (query: string) => void;
    openModalFn: () => void;
    placeholder: string;
}

export const TableMenu: React.FC<TableMenuProps> = ({ fetcherFn, openModalFn, placeholder }) => {
    return (
        <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-md mb-4">
            <Search onChange={fetcherFn} placeholder={placeholder} />
            <i onClick={openModalFn} className="mgc_add_square_fill text-4xl hover:text-[var(--main-color)]/80 text-[var(--main-color)] cursor-pointer"></i>
        </div>
    );
};
