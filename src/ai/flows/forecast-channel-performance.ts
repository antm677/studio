'use server';

/**
 * @fileOverview Forecasts the performance metrics of a YouTube channel based on historical data.
 *
 * - forecastChannelPerformance - A function that forecasts channel performance.
 * - ForecastChannelPerformanceInput - The input type for the forecastChannelPerformance function.
 * - ForecastChannelPerformanceOutput - The return type for the forecastChannelPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ForecastChannelPerformanceInputSchema = z.object({
  channelName: z.string().describe('The name of the YouTube channel.'),
  historicalData: z.string().describe('Historical performance data of the channel in time series format, e.g., daily views, subscribers, etc.'),
});
export type ForecastChannelPerformanceInput = z.infer<typeof ForecastChannelPerformanceInputSchema>;

const ForecastChannelPerformanceOutputSchema = z.object({
  forecastSummary: z.string().describe('A summary of the predicted future performance of the channel.'),
  keyMetricsForecast: z.string().describe('Forecasted key performance metrics such as views, subscribers, and engagement rates.'),
  potentialTrends: z.string().describe('Identified potential trends that could impact the channel performance.'),
});
export type ForecastChannelPerformanceOutput = z.infer<typeof ForecastChannelPerformanceOutputSchema>;

export async function forecastChannelPerformance(input: ForecastChannelPerformanceInput): Promise<ForecastChannelPerformanceOutput> {
  return forecastChannelPerformanceFlow(input);
}

const forecastChannelPerformancePrompt = ai.definePrompt({
  name: 'forecastChannelPerformancePrompt',
  input: {schema: ForecastChannelPerformanceInputSchema},
  output: {schema: ForecastChannelPerformanceOutputSchema},
  prompt: `You are an expert in forecasting YouTube channel performance based on historical data.

  Analyze the following historical data of the channel: {{{historicalData}}}

  Based on this data, provide:
  1.  A summary of the predicted future performance of the channel.
  2.  Forecasted key performance metrics such as views, subscribers, and engagement rates.
  3.  Identified potential trends that could impact the channel performance.

  Ensure the output is well-structured and easy to understand.  Limit the response to 200 words.  Do not convey guarantees or other implicit warranty.
  `,
});

const forecastChannelPerformanceFlow = ai.defineFlow(
  {
    name: 'forecastChannelPerformanceFlow',
    inputSchema: ForecastChannelPerformanceInputSchema,
    outputSchema: ForecastChannelPerformanceOutputSchema,
  },
  async input => {
    const {output} = await forecastChannelPerformancePrompt(input);
    return output!;
  }
);
