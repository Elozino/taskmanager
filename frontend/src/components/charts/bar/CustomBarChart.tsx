import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface CustomBarChartProp {
  data: { name: string; value: number }[];
  color: string[];
}

interface CustomTooltipPayload {
  name?: string;
  value?: number;
  payload?: {
    name: string;
    value: number;
  };
}

const CustomBarChart = ({ data, color }: CustomBarChartProp) => {
  const getBarColor = (index: number) => color[index] ?? '#6B7280';

  const CustomToolTip = ({ active, payload }: { active?: boolean; payload?: CustomTooltipPayload[] }) => {
    if (active && payload && payload.length) {
      const chartItem = payload[0]?.payload;
      const label = chartItem?.name ?? payload[0]?.name;
      const value = chartItem?.value ?? payload[0]?.value;

      return (
        <div className="bg-white p-3 border border-black/10 rounded-lg shadow-xl shadow-black/10 dark:bg-[#151824] dark:border-white/10">
          <p className="text-xs font-extrabold text-primary mb-1">{label}</p>
          <p className="text-sm text-ink/60 dark:text-white/60">Count: {' '}
            <span className="text-sm font-extrabold text-ink dark:text-white">
              {value}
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
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-ink/55 dark:text-white/55"
            stroke="none"
          />
          <YAxis
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-ink/55 dark:text-white/55"
            stroke="none"
          />
          <Tooltip content={<CustomToolTip active={false} payload={data} />} cursor={{ fill: 'transparent' }} />
          <Bar
            dataKey={'value'}
            name="Tasks"
            fill="#6C5CE7"
            radius={[10, 10, 3, 3]}
            activeBar={{ fill: '#10121B' }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={getBarColor(index)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CustomBarChart
