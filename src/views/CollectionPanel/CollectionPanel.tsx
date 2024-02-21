import { CollectionType } from "../../models/_Types";
import useCollection from "../../stores/useCollection";
import CollectionItem from "./components/CollectionItem";

const CollectionPanel = () => {
  const { collections } = useCollection();

  const keys = Object.keys(collections);

  return (
    <div className="flex flex-col w-[250px] h-full select-none">
      <div className="flex flex-col items-start w-full px-2 py-2 border-b text-center font-semibold">
        <p className="text-lg">Component Collections</p>
        <p className="text-sm text-gray-400">10 Components</p>
        <input className="w-full border px-1.5 py-1 mt-2 rounded text-sm outline-none text-gray-500" placeholder="Resistor..." />
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-3  p-2 overflow-y-scroll">
        {keys.map((k) => (
          <CollectionItem key={k} data={collections[k as CollectionType]} />
        ))}
      </div>
    </div>
  );
};

export default CollectionPanel;
