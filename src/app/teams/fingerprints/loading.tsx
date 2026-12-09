import { Bone, PageSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Team fingerprints" filters={false}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 30 }, (_, i) => (
          <Bone key={i} className="h-48 w-full rounded-md" />
        ))}
      </div>
    </PageSkeleton>
  );
}
