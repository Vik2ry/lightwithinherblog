"use client"

import * as React from "react"
import { ChartContainer, type ChartContainerProps, type ChartConfig } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Helper to generate a unique ID for the chart
const generateId = () => `chart-${Math.random().toString(36).substring(2, 9)}`

// ChartContext to pass chart config and ID down to children
type ChartContextType = {
  config: ChartConfig
  id: string
}

const ChartContext = React.createContext<ChartContextType | undefined>(undefined)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <Chart />")
  }
  return context
}

// Chart component
type ChartProps = ChartContainerProps & {
  config: ChartConfig
}

const Chart = React.forwardRef<HTMLDivElement, ChartProps>(({ config, className, children, ...props }, ref) => {
  const id = React.useMemo(generateId, [])
  return (
    <ChartContext.Provider value={{ config, id }}>
      <ChartContainer id={id} ref={ref} className={cn("flex flex-col", className)} config={config} {...props}>
        {children}
      </ChartContainer>
    </ChartContext.Provider>
  )
})
Chart.displayName = "Chart"

// ChartCrosshair component
const ChartCrosshair = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("absolute inset-x-0 top-0 grid h-full w-full auto-rows-fr place-items-center", className)}
        {...props}
      >
        {children}
      </div>
    )
  },
)
ChartCrosshair.displayName = "ChartCrosshair"

// ChartTooltip component
const ChartTooltip = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-50 max-w-[200px] rounded-lg border border-gray-200 bg-white p-2 text-sm shadow-md dark:border-gray-800 dark:bg-gray-950",
        className,
      )}
      {...props}
    />
  )
}
ChartTooltip.displayName = "ChartTooltip"

// ChartTooltipContent component
const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    hideLabel?: boolean
    valueFormatter?: (value: number) => string
  }
>(({ className, hideLabel = false, valueFormatter, ...props }, ref) => {
  const { config, id } = useChart()

  return (
    <div ref={ref} className={cn("grid min-w-[120px] gap-0.5", className)} {...props}>
      {!hideLabel && <div className="text-xs text-muted-foreground" data-tooltip-label />}
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-2">
        {Object.entries(config).map(([key, item]) => {
          if (item.hideTooltip) return null
          return (
            <React.Fragment key={key}>
              <span
                className="text-muted-foreground"
                data-tooltip-name={key}
                style={{
                  viewTransitionName: `tooltip-${id}-${key}`,
                }}
              />
              <span
                data-tooltip-value={key}
                data-tooltip-value-formatter={valueFormatter}
                style={{
                  viewTransitionName: `tooltip-${id}-${key}-value`,
                }}
              />
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

// ChartLegend component
const ChartLegend = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    content?: React.ComponentFunction<any>
    className?: string
  }
>(({ content, className, ...props }, ref) => {
  const { id } = useChart()
  return (
    <div
      ref={ref}
      className={cn("flex items-center justify-center gap-4 px-2 text-xs font-medium", className)}
      {...props}
    >
      {content ? content() : <ChartLegendContent />}
    </div>
  )
})
ChartLegend.displayName = "ChartLegend"

// ChartLegendContent component
const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    hideLabel?: boolean
  }
>(({ className, hideLabel = false, ...props }, ref) => {
  const { config } = useChart()

  return (
    <div ref={ref} className={cn("flex items-center justify-center gap-4", className)} {...props}>
      {Object.entries(config).map(([key, item]) => {
        if (item.hideLegend) return null
        return (
          <div key={key} data-legend-item={key} className="flex items-center gap-1.5">
            <span
              className="h-3 w-3 shrink-0 rounded-[2px]"
              data-legend-icon={key}
              style={{
                backgroundColor: item.color,
              }}
            />
            {!hideLabel && (
              <span className="text-muted-foreground" data-legend-label={key}>
                {item.label}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
})
ChartLegendContent.displayName = "ChartLegendContent"

// ChartSelect component
const ChartSelect = ({ className, children, ...props }: React.ComponentProps<typeof Select>) => {
  const { id } = useChart()
  return (
    <Select defaultValue={`desktop-${id}`} {...props}>
      <ChartSelectTrigger className={className}>
        <SelectValue aria-label="Select a period" />
      </ChartSelectTrigger>
      <SelectContent align="end" className="w-[160px]">
        {children}
      </SelectContent>
    </Select>
  )
}
ChartSelect.displayName = "ChartSelect"

// ChartSelectTrigger component
const ChartSelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectTrigger>,
  React.ComponentPropsWithoutRef<typeof SelectTrigger>
>(({ className, children, ...props }, ref) => (
  <SelectTrigger
    ref={ref}
    className={cn("h-7 rounded-lg pl-2 pr-1.5 text-xs [&_[data-state=open]>svg]:-rotate-90", className)}
    {...props}
  >
    {children}
  </SelectTrigger>
))
ChartSelectTrigger.displayName = "ChartSelectTrigger"

// ChartSelectItem component
const ChartSelectItem = React.forwardRef<
  React.ElementRef<typeof SelectItem>,
  React.ComponentPropsWithoutRef<typeof SelectItem>
>(({ className, children, ...props }, ref) => (
  <SelectItem ref={ref} className={cn("h-7 text-xs", className)} {...props}>
    {children}
  </SelectItem>
))
ChartSelectItem.displayName = "ChartSelectItem"

export {
  Chart,
  ChartCrosshair,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartSelect,
  ChartSelectTrigger,
  ChartSelectItem,
}
