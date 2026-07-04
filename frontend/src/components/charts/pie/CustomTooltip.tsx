const CustomTooltip = ({ active, payload }: { active: boolean; payload: { name: string; value: number }[] }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className='bg-white p-3 border border-black/10 shadow-xl shadow-black/10 rounded-lg dark:bg-[#151824] dark:border-white/10'>
      <p className="text-xs font-extrabold text-primary mb-1">{payload?.[0]?.name}</p>
      <p className="text-sm text-ink/60 dark:text-white/60">
        Count: <span className="text-sm font-extrabold text-ink dark:text-white">{payload?.[0]?.value}</span>
      </p>
    </div>
  )
}

export default CustomTooltip
