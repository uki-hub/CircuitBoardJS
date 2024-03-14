import CircuitBoard from "../../CircuitBoard/CircuitBoard";
import ControlPanel from "../../ControlPanel/ControlPanel";
import DevPanel from "./components/DevPanel";

const DevPage = () => {
  return (
    <div className="flex w-full h-screen">
      <div className="h-full flex flex-row">
        <ControlPanel />
        <CircuitBoard />
      </div>
      <DevPanel />
    </div>
  );
};

export default DevPage;
