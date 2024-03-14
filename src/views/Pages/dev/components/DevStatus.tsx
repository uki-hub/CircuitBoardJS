import useCircuitBoard from "../../../../stores/useCircuitBoard";

const DevStatus = () => {
  const circuitBoard = useCircuitBoard();

  return (
    <div className=" w-full py-1 px-2 bg-gray-200">
      <div className="h-full flex flex-col gap-1.5">
        <div className="flex flex-row">
          <span className="w-[20%]">Pointer</span>
          <div className="flex gap-4">
            <span>
              <b>(X {circuitBoard.pointerPos.x}</b>, <b>Y {circuitBoard.pointerPos.y})</b>
            </span>
            <span>
              <b>(X {circuitBoard.gridPointPos.x}</b>, <b>Y {circuitBoard.gridPointPos.y})</b>
            </span>
          </div>
        </div>
        <div className="flex flex-row">
          <span className="w-[20%]">Target Info</span>
          <div className="w-[80%] break-all text-sm text-gray-600">{JSON.stringify(circuitBoard.__pointerTargetInfo)}</div>
        </div>
      </div>
    </div>
  );
};

export default DevStatus;
