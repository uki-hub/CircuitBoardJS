import { CollectionType } from "../../models/_Types";
import useCollection from "../../stores/useCollection";
import CollectionItem from "./components/CollectionItem";

const CollectionPanel = () => {
  const { collections } = useCollection();

  const keys = Object.keys(collections);

  return (
    <div className=" grid grid-cols-2 gap-x-2 gap-y-3 p-2 overflow-y-scroll">
      {keys.map((k) => (
        <CollectionItem key={k} data={collections[k as CollectionType]} />
      ))}
      {keys.map((k) => (
        <CollectionItem key={k} data={collections[k as CollectionType]} />
      ))}
      {keys.map((k) => (
        <CollectionItem key={k} data={collections[k as CollectionType]} />
      ))}
    </div>
  );
};

export default CollectionPanel;
