import { PageSkeleton, TableSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Compare">
      <TableSkeleton rows={12} cols={3} />
    </PageSkeleton>
  );
}
