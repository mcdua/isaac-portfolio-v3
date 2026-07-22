type SectionTitleProps = {
  subtitle: string;
  title: string;
};

export default function SectionTitle({
  subtitle,
  title,
}: SectionTitleProps) {
  return (
    <div className="mb-20 text-center">
      <p className="font-semibold uppercase tracking-[5px] text-blue-400">
        {subtitle}
      </p>

      <h2 className="mt-4 text-5xl font-bold text-white">
        {title}
      </h2>
    </div>
  );
}