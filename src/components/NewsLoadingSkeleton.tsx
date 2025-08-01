
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const NewsLoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(9)].map((_, i) => (
        <Card key={i} className="bg-slate-800/40 border-slate-700/50 animate-pulse">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-3">
              <Skeleton className="h-6 w-20 bg-slate-700/50" />
              <Skeleton className="h-4 w-16 bg-slate-700/50" />
            </div>
            
            <Skeleton className="h-6 w-full mb-2 bg-slate-700/50" />
            <Skeleton className="h-6 w-4/5 mb-3 bg-slate-700/50" />
            
            <div className="space-y-2 mb-3">
              <Skeleton className="h-4 w-full bg-slate-700/50" />
              <Skeleton className="h-4 w-3/4 bg-slate-700/50" />
            </div>
            
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24 bg-slate-700/50" />
              <Skeleton className="h-4 w-8 bg-slate-700/50" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default NewsLoadingSkeleton;
