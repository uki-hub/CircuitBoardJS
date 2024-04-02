import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../stores/useCircuitBoard";
import CollectionPanel from "../CollectionPanel/CollectionPanel";

const ControlPanel = () => {
  const { boardInfo, mode, run, stopRun, remove, stopRemove, clear } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
      mode: state.mode,
      run: state.runMode,
      stopRun: state.stopRunMode,
      remove: state.removeMode,
      stopRemove: state.stopRemoveMode,
      clear: state.clear,
    }))
  );

  if (mode == "running")
    return (
      <div style={{ height: boardInfo.height }} className="flex flex-col justify-center items-center w-[250px] select-none bg-gray-100">
        <p className="text-gray-600 mb-2">Circuit is Running</p>
        <div className="flex justify-center items-center gap-2 text-sm text-gray-600">
          <div
            onClick={stopRun}
            className="w-full px-2 py-1 border rounded cursor-pointer text-center border-gray-300 bg-gray-100 hover:bg-gray-200 active:bg-gray-300"
          >
            STOP
          </div>
          <div className="w-full px-2 py-1 border rounded cursor-pointer text-center border-gray-300 bg-gray-100 hover:bg-gray-200 active:bg-gray-300">
            RESTART
          </div>
        </div>
      </div>
    );

  return (
    <div style={{ height: boardInfo.height }} className="flex flex-col w-[250px] select-none">
      <div className="flex flex-col">
        <p className="px-2 pt-2 text-lg font-semibold">Control</p>
        <div className="flex flex-col gap-3">
          <div className="flex gap-2 px-2 text-sm text-gray-600">
            <div
              onClick={run}
              className="w-full px-2 py-1 border rounded cursor-pointer text-center border-gray-300 bg-gray-100 hover:bg-gray-200 active:bg-gray-300"
            >
              RUN
            </div>
            <div
              onClick={mode == "editing" ? remove : stopRemove}
              className="w-full px-2 py-1 border rounded cursor-pointer text-center border-gray-300 bg-gray-100 hover:bg-gray-200 active:bg-gray-300"
            >
              {mode == "editing" ? "REMOVE" : "EDIT"}
            </div>
          </div>
          <div className="flex gap-2 px-2 text-sm text-gray-600">
            <div
              onClick={clear}
              className="w-full px-2 py-1 border rounded cursor-pointer text-center border-gray-300 bg-gray-100 hover:bg-gray-200 active:bg-gray-300"
            >
              CLEAR
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start w-full px-2 py-2 border-b text-center font-semibold">
        <p className="text-lg">Component Collections</p>
        <input className="w-full border px-1.5 py-1 mt-1 rounded text-sm outline-none text-gray-500" placeholder="Resistor..." />
      </div>
      <CollectionPanel />
    </div>
  );
};

export default ControlPanel;
