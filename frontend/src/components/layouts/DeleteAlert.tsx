import type { FC } from "react";

interface DeleteAlertProps {
  content: string;
  onDelete: () => void;
}

const DeleteAlert: FC<DeleteAlertProps> = ({ content, onDelete }) => {
  return (
    <div className="">
      <p>{content}</p>
      <div className="flex justify-end mt-6">
        <button
          onClick={onDelete}
          className="flex items-center justify-center gap-1.5 text-xs md:text-sm font-medium text-rose-500 whitespace-nowrap bg-rose-50 BORDER border-rose-100 rounded-lg px-4 py-2 cursor-pointer"
        >
          DELETE
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
