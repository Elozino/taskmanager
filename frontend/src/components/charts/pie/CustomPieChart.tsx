import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import CustomTooltip from './CustomTooltip';
import CustomLegend, { CustomLegendProps } from './CustomLegend';
interface CustomPieChartProp {
  data: { name: string, value: number }[];
  color: string[];
}

const CustomPieChart = ({ data, color }: CustomPieChartProp) => {
  return (
    <ResponsiveContainer width='100%' height={325}>
      <PieChart>
        <Pie
          data={data}
          dataKey={'value'}
          nameKey={'name'}
          cx={'50%'}
          cy={'50%'}
          innerRadius={100}
          outerRadius={130}
          labelLine={false}
        >
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={color[index % color.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip active={false} payload={data} />} />
        <Legend content={(props) => <CustomLegend {...props as CustomLegendProps} />} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default CustomPieChart