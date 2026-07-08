import React from "react";

export const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-200/70 rounded-lg ${className}`} />
);

export const SkeletonCard = () => (
  <div className="card p-5 space-y-3">
    <Skeleton className="h-4 w-1/3" />
    <Skeleton className="h-8 w-1/2" />
    <Skeleton className="h-3 w-full" />
  </div>
);

export default Skeleton;
