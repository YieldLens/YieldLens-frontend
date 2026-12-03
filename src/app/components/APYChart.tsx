import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { HistoricalAPY } from '../types/portfolio';
import { Button } from './ui/button';

type TimeRange = '24h' | '7d' | '30d';

const TIME_RANGES: { id: TimeRange; label: string; ariaLabel: string; sliceCount?: number }[] = [
  { id: '24h', label: '24h', ariaLabel: 'Show 24-hour historical chart', sliceCount: 2 },
  { id: '7d', label: '7d', ariaLabel: 'Show 7-day historical chart', sliceCount: 7 },
  { id: '30d', label: '30d', ariaLabel: 'Show 30-day historical chart' },
];

interface APYChartProps {
  data: HistoricalAPY[];
}

export function APYChart({ data }: APYChartProps) {
  const [timeframe, setTimeframe] = useState<TimeRange>('7d');

  const activeOption = TIME_RANGES.find((t) => t.id === timeframe);
  const visibleData =
    activeOption?.sliceCount && data.length > activeOption.sliceCount
      ? data.slice(-activeOption.sliceCount)
      : data;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Historical APY Trends</CardTitle>
          <CardDescription>Compare yield performance across protocols</CardDescription>
        </div>
        <div role="tablist" aria-label="Historical chart timeframe" className="flex items-center gap-1">
          {TIME_RANGES.map((range) => {
            const isSelected = timeframe === range.id;
            return (
              <Button
                key={range.id}
                type="button"
                role="tab"
                size="sm"
                variant={isSelected ? 'secondary' : 'ghost'}
                aria-selected={isSelected}
                aria-label={range.ariaLabel}
                onClick={() => setTimeframe(range.id)}
              >
                {range.label}
              </Button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={visibleData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="date"
              className="text-xs"
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis
              className="text-xs"
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'APY (%)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              formatter={(value: number) => [`${value.toFixed(1)}%`, '']}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="Soroswap"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="Phoenix Hub"
              stroke="#a855f7"
              strokeWidth={2}
              dot={{ fill: '#a855f7', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="Stellar Native Pools"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: '#22c55e', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="Aquarius"
              stroke="#06b6d4"
              strokeWidth={2}
              dot={{ fill: '#06b6d4', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
