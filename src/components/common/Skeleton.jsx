export const Skeleton = ({ width = '100%', height = '20px', className = '' }) => {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height }}
    />
  );
};

export const SkeletonCard = () => {
  return (
    <div className="card">
      <Skeleton height="24px" width="60%" className="mb-4" />
      <Skeleton height="16px" className="mb-2" />
      <Skeleton height="16px" className="mb-2" />
      <Skeleton height="16px" width="80%" />
    </div>
  );
};
