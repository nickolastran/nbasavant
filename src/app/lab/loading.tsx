import { Bone, PageSkeleton } from '@/components/Skeleton';

/** Covers the three lab tools; each opens with a "Lab" eyebrow, then a team picker and a big interactive panel. */
export default function Loading() {
  return (
    <div>
      <p className="eyebrow">Lab</p>
      <PageSkeleton filters={false}>
        <Bone className="h-[32rem] w-full rounded-md" />
      </PageSkeleton>
    </div>
  );
}
