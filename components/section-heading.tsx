export function SectionHeading({ title, className = '' }: { title: string; className?: string }) {
  return (
    <h2
      className={`text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl ${className}`}
    >
      {title}
    </h2>
  )
}
