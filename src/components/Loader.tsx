
export function Loader() {
  return (
    <div role="status" className="flex justify-center w-full pt-2">
      <div className="premium-loader" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}