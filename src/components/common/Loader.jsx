const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div
      className={`${sizes[size]} border-surface-lighter border-t-accent rounded-full animate-spin ${className}`}
    />
  );
};

const Skeleton = ({ width = '100%', height = '20px', rounded = 'rounded-lg', className = '' }) => {
  return (
    <div
      className={`animate-shimmer ${rounded} ${className}`}
      style={{ width, height }}
    />
  );
};

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-surface-lighter rounded-full" />
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-accent rounded-full animate-spin" />
        </div>
        <p className="text-text-secondary text-sm animate-pulse">Yuklanmoqda...</p>
      </div>
    </div>
  );
};

const CardSkeleton = () => {
  return (
    <div className="bg-surface rounded-2xl overflow-hidden border border-border">
      <Skeleton height="200px" rounded="rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton width="70%" height="24px" />
        <Skeleton width="100%" height="16px" />
        <Skeleton width="40%" height="20px" />
      </div>
    </div>
  );
};

export { Spinner, Skeleton, PageLoader, CardSkeleton };
export default Spinner;
