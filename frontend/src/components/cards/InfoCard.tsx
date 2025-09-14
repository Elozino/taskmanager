import React from "react";


interface InfoCardProps {
  icon?: React.ReactElement;
  label: string;
  value: number | string;
  color: string;
}
const InfoCard = ({ label, value, color }: InfoCardProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-1.5 h-3 md:h-4 ${color} rounded-full`} />
      <p className="text-xs md:text-sm text-gray-500">
        <span className="text-sm md:text-base text-black font-semibold">{value}</span> {label}
      </p>
    </div>
  )
}

export default InfoCard