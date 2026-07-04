import { Props as DefaultLegendProps } from "recharts/types/component/DefaultLegendContent"

interface LegendEntryPayload {
  name: string
  value: number
}

interface LegendEntry {
  value: string
  color?: string
  type?: string
  id?: string | number
  payload: LegendEntryPayload
}

export interface CustomLegendProps extends Omit<DefaultLegendProps, "payload"> {
  payload?: LegendEntry[]
}

const CustomLegend = ({ payload }: CustomLegendProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center mt-2 space-x-2">
      {payload?.map((entry, index) => (
        <div className="flex items-center space-x-2" key={`item-${index}`}>
          <div
            className="size-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-ink/70 font-bold dark:text-white/70">
            {entry.payload.name}
          </span>
        </div>
      ))}
    </div>
  )
}

export default CustomLegend
