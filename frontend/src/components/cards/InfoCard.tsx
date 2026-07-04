import React from "react";


interface InfoCardProps {
  icon?: React.ReactElement;
  label: string;
  value: number | string;
  color: string;
}
const InfoCard = ({ label, value, color }: InfoCardProps) => {
  return (
    <div className="rounded-lg border border-black/5 bg-white p-4 shadow-sm shadow-black/5 transition-colors duration-300 dark:bg-white/[0.04] dark:border-white/10 dark:shadow-black/20">
      <div className={`h-1.5 w-12 ${color} rounded-full`} />
      <p className="mt-4 text-2xl font-extrabold text-ink dark:text-white">{value}</p>
      <p className="mt-1 text-xs md:text-sm font-semibold text-ink/50 dark:text-white/50">{label}</p>
    </div>
  )
}

export default InfoCard
