import type { FC } from "react";

interface ProgressProps {
  progress: number;
  status: string;
}

const getColor = (status: string) => {
  switch (status) {
    case "In Progress":
      return "#14B8A6";
    case "Completed":
      return "#22C55E";
    default:
      return "#6C5CE7";
  }
};

const Progress: FC<ProgressProps> = ({ progress, status }) => {
  return (
    <div
      className="w-full bg-black/10 rounded-full h-2 overflow-hidden"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.min(Math.max(progress || 0, 0), 100)}
    >
      <div
        className="h-2 rounded-full transition-all"
        style={{ width: `${Math.min(Math.max(progress || 0, 0), 100)}%`, backgroundColor: getColor(status) }}
      ></div>
    </div>
  );
};

export default Progress;
