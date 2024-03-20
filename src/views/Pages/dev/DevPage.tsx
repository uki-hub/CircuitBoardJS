import useCircuitBoard from "../../../stores/useCircuitBoard";
import CircuitBoard from "../../CircuitBoard/CircuitBoard";
import ControlPanel from "../../ControlPanel/ControlPanel";
import DevPanel from "./components/DevPanel";

const DevPage = () => {
  return (
    <div className="flex w-full h-screen">
      <div className="flex flex-col">
        <div className="flex flex-row">
          <ControlPanel />
          <CircuitBoard />
        </div>
        <div className="flex gap-3 p-4">
          <button onClick={() => console.log(useCircuitBoard.getState().components)} className="border bg-slate-100 p-2">Log Components</button>
        </div>
      </div>

      <DevPanel />
    </div>
  );
};

export default DevPage;
