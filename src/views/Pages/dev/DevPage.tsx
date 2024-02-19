import CircuitBoard from "../../CircuitBoard/CircuitBoard";
import CollectionPanel from "../../CollectionPanel/CollectionPanel";
import DevPanel from "./components/DevPanel";
import DevStatus from "./components/DevStatus";

const DevPage = () => {
  return (
    <div className="flex w-full h-screen">
      <div className="h-full flex flex-col">
        <div className="flex flex-row">
          <CollectionPanel />
          <CircuitBoard />
        </div>

        <DevStatus />
      </div>
      <DevPanel />
    </div>
  );
};

export default DevPage;
