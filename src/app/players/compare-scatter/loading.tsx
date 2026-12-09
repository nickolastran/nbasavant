import { Bone, PageSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Player scatter">
      <Bone className="aspect-[3/2] max-h-[660px] !h-auto w-full rounded-md" />
    </PageSkeleton>
  );
}
