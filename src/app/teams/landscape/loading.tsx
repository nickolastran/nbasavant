import { Bone, PageSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <PageSkeleton title="Title Zone" filters={false}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <Bone className="aspect-square !h-auto w-full rounded-md" />
        <Bone className="h-64 w-full rounded-md" />
      </div>
    </PageSkeleton>
  );
}
