import useCircuitBoard from "../../../../stores/useCircuitBoard";

const DevStatus = () => {
  const circuitBoard = useCircuitBoard();

  return (
    <div className=" w-full h-full py-1 px-2 bg-gray-200">
      <div className="flex w-full h-full">
        <div className="flex flex-col gap-1.5 w-1/2">
          <div className="flex flex-row">
            <span className="w-[20%]">Pointer</span>
            <span>
              <b>X {circuitBoard.pointerPos.x}</b>, <b>Y {circuitBoard.pointerPos.y}</b>
            </span>
          </div>

          <div className="flex flex-row">
            <span className="w-[20%]">Grid Point</span>
            <span>
              <b>X {circuitBoard.gridPointPos.x}</b>, <b>Y {circuitBoard.gridPointPos.y}</b>
            </span>
          </div>
          <div className="flex flex-row">
            <span className="w-[20%]">Cabling</span>
            <div className="flex flex-col">
              <span>
                <b>
                  From [{circuitBoard.cablingFrom?.x}, {circuitBoard.cablingFrom?.y}]
                </b>
              </span>
              <b>
                To [{circuitBoard.cablingTo?.x}, {circuitBoard.cablingTo?.y}]
              </b>
            </div>
          </div>
          <div className="flex flex-row">
            <span className="w-[20%]">Target Info</span>
            <div className="w-[80%] break-all text-sm text-gray-600">{JSON.stringify(circuitBoard.__pointerTargetInfo)}</div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 w-1/2">
          <div className="flex flex-row w-full">
            <span className="w-[30%]">Component</span>
            <div className="w-[70%] break-all text-sm text-gray-600">{JSON.stringify(circuitBoard.components.length)}</div>
          </div>
          <div className="flex flex-row w-full">
            <span className="w-[30%]">Cabling Source</span>
            <div className="w-[70%] break-all text-sm text-gray-600">{JSON.stringify(circuitBoard.cablingSource)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevStatus;
