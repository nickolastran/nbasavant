import { PageSkeleton, TableSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Awards Race">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <TableSkeleton key={i} title rows={5} cols={3} />
        ))}
      </div>
    </PageSkeleton>
  );
}
