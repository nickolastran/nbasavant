import { Bone, PageSkeleton, TableSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Shot Chart Analyzer">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Bone className="h-[560px] w-full rounded-md" />
        <TableSkeleton rows={8} cols={5} />
      </div>
    </PageSkeleton>
  );
}
