const TitleAndDescription = ({ title, description }) => {
  return (
    <hgroup className="space-y-2">
      {title && (
        <h2 className="text-2xl lg:text-3xl font-bold capitalize text-primary">
          {title}
        </h2>
      )}
      {description && <p className="text-black max-w-4xl">{description}</p>}
    </hgroup>
  );
};

export default TitleAndDescription;
