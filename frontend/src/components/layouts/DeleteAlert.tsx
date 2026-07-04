import type { FC } from "react";

interface DeleteAlertProps {
  content: string;
  onDelete: () => void;
}

const DeleteAlert: FC<DeleteAlertProps> = ({ content, onDelete }) => {
  return (
    <div className="">
      <p className="text-sm font-medium text-ink/70 dark:text-white/70">{content}</p>
      <div className="flex justify-end mt-6">
        <button
          onClick={onDelete}
          className="flex items-center justify-center gap-1.5 text-xs md:text-sm font-extrabold text-primary whitespace-nowrap bg-primary/10 border border-primary/20 hover:border-primary/50 rounded-lg px-4 py-2 cursor-pointer transition"
        >
          DELETE
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
