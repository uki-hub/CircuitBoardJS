import CircuitBoard from "../../CircuitBoard/CircuitBoard";
import DevPanel from "./components/DevPanel";
import DevStatus from "./components/DevStatus";

const DevPage = () => {
  return (
    <div className="flex w-full h-screen">
      <div className="h-full flex flex-col">
        <CircuitBoard />
        <DevStatus />
      </div>
     <DevPanel />
    </div>
  );
};

export default DevPage;
