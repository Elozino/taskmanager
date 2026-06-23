import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface CustomBarChartProp {
  data: { name: string; value: number }[];
  color: string[];
}

const CustomBarChart = ({ data }: CustomBarChartProp) => {
  const getBarColor = ({ name }: { name: string }) => {
    switch (name) {
      case 'Low':
        return '#10B981';
      case 'Medium':
        return '#F59E0B';
      case 'High':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  }

  const CustomToolTip = ({ active, payload }: { active: boolean; payload: { name: string; value: number }[] }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-2 border border-gray-300 rounded-lg shadow-md">
          <p className="text-xs font-semibold text-purple-800 mb-1">{data?.name}</p>
          <p className="text-sm text-gray-600">value: {' '}
            <span className="text-sm font-medium text-gray-900">
              {data?.value}
            </span>
          </p>
        </div>
      )
    }
    return null;
  }

  return (
    <div>
      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid stroke="none" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: "#555" }}
            stroke="none"
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#555" }}
            stroke="none"
          />
          <Tooltip content={<CustomToolTip active={false} payload={data} />} cursor={{ fill: 'transparent' }} />
          <Bar
            dataKey="value"
            name="name"
            fill="#FF8042"
            radius={[10, 10, 0, 0]}
            activeBar={{ fill: 'green' }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CustomBarChart