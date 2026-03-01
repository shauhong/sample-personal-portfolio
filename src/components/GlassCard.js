export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`glass rounded-[2rem] p-8 md:p-12 shadow-[0_24px_64px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.4)] ${className}`}
    >
      {children}
    </div>
  );
}
