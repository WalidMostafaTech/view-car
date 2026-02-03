import { GiCarWheel } from "react-icons/gi";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <GiCarWheel className="text-7xl lg:text-8xl text-primary animate-spin" />

      <h2 className="text-lg font-bold text-primary mt-4">Loading</h2>
    </div>
  );
};
export default Loader;
