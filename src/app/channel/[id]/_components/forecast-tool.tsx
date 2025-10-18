'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BrainCircuit, Lightbulb, LineChart } from 'lucide-react';
import { getForecast } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { ForecastChannelPerformanceOutput } from '@/ai/flows/forecast-channel-performance';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type ForecastToolProps = {
  channelName: string;
  historicalData: string;
};

export default function ForecastTool({ channelName, historicalData }: ForecastToolProps) {
  const [isPending, startTransition] = useTransition();
  const [forecast, setForecast] = useState<ForecastChannelPerformanceOutput | null>(null);
  const { toast } = useToast();

  const handleForecast = () => {
    startTransition(async () => {
      try {
        const result = await getForecast(channelName, historicalData);
        setForecast(result);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error Generating Forecast',
          description: error instanceof Error ? error.message : 'An unknown error occurred.',
        });
        setForecast(null);
      }
    });
  };

  const renderContent = () => {
    if (isPending) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-16 w-full" />
        </div>
      );
    }

    if (forecast) {
      return (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold flex items-center gap-2"><LineChart className="h-5 w-5 text-primary" /> Key Metrics Forecast</h4>
            <p className="text-sm text-muted-foreground">{forecast.keyMetricsForecast}</p>
          </div>
          <div>
            <h4 className="font-semibold flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" /> Potential Trends</h4>
            <p className="text-sm text-muted-foreground">{forecast.potentialTrends}</p>
          </div>
        </div>
      );
    }

    return (
        <div className="text-center text-muted-foreground space-y-4">
            <div className="flex justify-center">
                <BrainCircuit className="h-12 w-12" />
            </div>
            <p>Click the button to generate an AI-powered performance forecast based on recent channel activity.</p>
        </div>
    );
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>AI Performance Forecast</CardTitle>
        <CardDescription>{forecast ? forecast.forecastSummary : 'Predict future performance with generative AI.'}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {renderContent()}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={handleForecast} disabled={isPending} className="w-full sm:w-auto">
          {isPending ? 'Generating...' : 'Forecast Performance'}
        </Button>
         <Alert variant="default" className="border-accent">
          <Lightbulb className="h-4 w-4 text-accent" />
          <AlertTitle className="text-accent">Disclaimer</AlertTitle>
          <AlertDescription>
            This is a predictive tool. Forecasts are based on past performance and are not guarantees of future results.
          </AlertDescription>
        </Alert>
      </CardFooter>
    </Card>
  );
}
