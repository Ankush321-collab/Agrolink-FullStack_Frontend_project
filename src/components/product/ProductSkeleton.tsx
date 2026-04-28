import { Skeleton } from '@/components/ui/Skeleton';

export function ProductSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm">
      <Skeleton className="aspect-square w-full" />
      <div className="flex flex-1 flex-col p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-9 w-full mt-2" />
      </div>
    </div>
  );
}
