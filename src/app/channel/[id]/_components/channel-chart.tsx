'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, BarChart as RechartsBarChart } from 'recharts';

type ChannelChartProps = {
  chartData: { date: string; views: number }[];
  chartConfig: ChartConfig;
};

export function ChannelChart({ chartData, chartConfig }: ChannelChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <RechartsBarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="views" fill="var(--color-views)" radius={4} />
      </RechartsBarChart>
    </ChartContainer>
  );
}
