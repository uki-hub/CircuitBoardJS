import CircuitBoard from "../../CircuitBoard/CircuitBoard";
import ControlPanel from "../../ControlPanel/ControlPanel";
import DevControl from "./components/DevControl";
import DevPanel from "./components/DevPanel";

const DevPage = () => {
  return (
    <div className="flex w-full h-screen">
      <div className="flex flex-col">
        <div className="flex flex-row">
          <ControlPanel />
          <CircuitBoard />
        </div>
        <DevControl />
      </div>

      <DevPanel />
    </div>
  );
};

export default DevPage;
