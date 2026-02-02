const SectionTitle = ({ title, subtitle, description, wide = true }) => {
  return (
    <hgroup className={`${!wide ? "max-w-lg" : ""} space-y-2`}>
      {title && <p className="text-black">{title}</p>}
      {subtitle && (
        <h2 className="text-3xl lg:text-4xl font-bold capitalize text-primary">
          {subtitle}
        </h2>
      )}
      {description && <p>{description}</p>}
    </hgroup>
  );
};

export default SectionTitle;
