import { FaCircle } from "react-icons/fa";

const ListSection = ({ list }) => {
  return (
    <ul className="space-y-4">
      {list.map((item) => (
        <li key={item.id} className="flex gap-2">
          <FaCircle className="text-primary mt-1" />

          <p className="flex-1 text-md">{item.content}</p>
        </li>
      ))}
    </ul>
  );
};

export default ListSection;
