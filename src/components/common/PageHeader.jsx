const PageHeader = ({ title, description }) => {
  return (
    <div className="bg-primary-light min-h-64 content-center">
      <hgroup className="container space-y-4 py-8 text-center lg:text-start">
        {title && (
          <h2 className="text-3xl lg:text-4xl font-bold capitalize text-primary">
            {title}
          </h2>
        )}
        {description && <p className="lg:max-w-4xl">{description}</p>}
      </hgroup>
    </div>
  );
};

export default PageHeader;
