export default function Skeleton() {
  return (
    <div className="skeleton">
      <div className="image" style={{ aspectRatio: '1/1' }}></div>
      <div className="text h-4 w-full"></div>
      <div className="text h-4 w-3/4"></div>
      <div className="text h-4 w-1/2"></div>
    </div>
  );
}