const Spinner = ({ size = 'md', className = '' }) => {
  const s = { sm: 'w-4 h-4 border-2', md: 'w-7 h-7 border-2', lg: 'w-10 h-10 border-[3px]' };
  return (
    <div className={`${s[size]} border-[#E8E5DF] border-t-[#B89B5E] rounded-full animate-spin ${className}`} />
  );
};

const Skeleton = ({ width = '100%', height = '16px', rounded = 'rounded-lg', className = '' }) => (
  <div className={`animate-shimmer ${rounded} ${className}`} style={{ width, height }} />
);

const PageLoader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F8F7F4]">
    <div className="flex flex-col items-center gap-4">
      <Spinner size="lg" />
      <p className="text-[#9A9A9A] text-sm tracking-wide">Loading…</p>
    </div>
  </div>
);

const CardSkeleton = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-[#E8E5DF]">
    <Skeleton height="240px" rounded="rounded-none" />
    <div className="p-5 space-y-3">
      <Skeleton width="65%" height="20px" />
      <Skeleton width="90%" height="14px" />
      <Skeleton width="40%" height="14px" />
      <div className="flex justify-between items-center pt-3">
        <Skeleton width="30%" height="24px" />
        <Skeleton width="28%" height="36px" rounded="rounded-xl" />
      </div>
    </div>
  </div>
);

export { Spinner, Skeleton, PageLoader, CardSkeleton };
export default Spinner;
