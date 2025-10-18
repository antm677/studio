import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  BarChart,
  Eye,
  Users,
  Video,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, BarChart as RechartsBarChart } from 'recharts';
import { dummyChannels } from '@/lib/dummy-data';
import ForecastTool from './_components/forecast-tool';
import { ChartConfig } from '@/components/ui/chart';

export default async function ChannelPage({ params }: { params: { id: string } }) {
  const channel = dummyChannels.find((c) => c.id === params.id);

  if (!channel) {
    notFound();
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const chartData = channel.metrics.map(metric => ({
    date: new Date(metric.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    views: metric.views
  }));

  const chartConfig = {
    views: {
      label: 'Views',
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  const historicalDataString = channel.metrics
    .map(m => `Date: ${m.date}, Views: ${m.views}, Subscribers: ${m.subscribers}`)
    .join('\n');

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="relative h-32 md:h-48 w-full">
           <Image
            src={channel.coverUrl}
            alt={`${channel.name} cover image`}
            layout="fill"
            objectFit="cover"
            className="object-cover"
          />
        </div>
        <CardHeader className="flex flex-col items-center text-center -mt-16 sm:-mt-20 md:-mt-24">
            <Image
                src={channel.avatarUrl}
                alt={`${channel.name} avatar`}
                width={128}
                height={128}
                className="h-24 w-24 md:h-32 md:w-32 rounded-full border-4 border-background bg-background"
            />
            <CardTitle className="font-headline text-3xl mt-4">{channel.name}</CardTitle>
            <CardDescription className="max-w-2xl mx-auto">{channel.description}</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscribers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(channel.subscribers)}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(channel.totalViews)}</div>
            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{channel.totalVideos}</div>
            <p className="text-xs text-muted-foreground">+19% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.5%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Views This Month</CardTitle>
            <CardDescription>Daily view count for the past 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>
        
        <ForecastTool channelName={channel.name} historicalData={historicalDataString} />
      </div>
    </div>
  );
}
