export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="bg-grid mask-radial absolute inset-0" />
    </div>
  );
}
