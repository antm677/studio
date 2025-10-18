'use server';

import { forecastChannelPerformance, ForecastChannelPerformanceOutput } from '@/ai/flows/forecast-channel-performance';

export async function getForecast(channelName: string, historicalData: string): Promise<ForecastChannelPerformanceOutput> {
  try {
    const forecast = await forecastChannelPerformance({
      channelName,
      historicalData,
    });
    return forecast;
  } catch (error) {
    console.error('Error getting forecast:', error);
    throw new Error('Failed to generate forecast.');
  }
}
