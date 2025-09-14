const CustomTooltip = ({ active, payload }: { active: boolean; payload: { name: string; value: number }[] }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className='bg-white p-2 border border-gray-300 shadow-m rounded-lg'>
      <p className="text-xs font-semibold  text-purple-800 mb-1">{payload?.[0]?.name}</p>
      <p className="text-sm text-gray-600">
        Count: <span className="text-sm font-medium text-gray-900">{payload?.[0]?.value}</span>
      </p>
    </div>
  )
}

export default CustomTooltip