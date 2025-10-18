import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Users, Video, Plus } from 'lucide-react';
import { dummyChannels, dummyWatchlists } from '@/lib/dummy-data';

export default function DashboardPage() {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search for a YouTube channel by name or URL..." className="pl-10" />
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Channel
        </Button>
      </div>

      <Tabs defaultValue={dummyWatchlists[0].id} className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {dummyWatchlists.map((watchlist) => (
            <TabsTrigger key={watchlist.id} value={watchlist.id}>
              {watchlist.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {dummyWatchlists.map((watchlist) => (
          <TabsContent key={watchlist.id} value={watchlist.id}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {dummyChannels
                .filter((channel) => watchlist.channelIds.includes(channel.id))
                .map((channel) => (
                  <Card key={channel.id}>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <Image
                        src={channel.avatarUrl}
                        alt={`${channel.name} avatar`}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full border"
                      />
                      <div>
                        <CardTitle className="text-lg font-headline">
                           <Link href={`/channel/${channel.id}`} className="hover:underline">
                            {channel.name}
                          </Link>
                        </CardTitle>
                        <CardDescription>
                          Channel Insights
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">{formatNumber(channel.subscribers)}</p>
                          <p className="text-xs text-muted-foreground">Subscribers</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">{formatNumber(channel.totalVideos)}</p>
                          <p className="text-xs text-muted-foreground">Videos</p>
                        </div>
                      </div>
                    </CardContent>
                     <CardFooter>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <Link href={`/channel/${channel.id}`}>View Details</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
