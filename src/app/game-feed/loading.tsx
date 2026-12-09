import { BoardSkeleton, PageSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Game Feed" controls={['10rem']} filters={false}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 12 }, (_, i) => (
          <BoardSkeleton key={i} />
        ))}
      </div>
    </PageSkeleton>
  );
}
