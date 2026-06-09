export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
      <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {description ? (
        <p className="text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
