import useCircuitBoard from "../../../../stores/useCircuitBoard";
import SimpleBox from "../../../CircuitBoard/Collections/SimpleBox";

const DevPanel = () => {
  const circuitBoard = useCircuitBoard();

  return (
    <div className="w-full h-full overflow-y-auto bg-green-500">
      <div className="flex w-full">
        <div
          className="p-3 bg-white"
          onClick={() => {
            SimpleBox.Create({
              initialPos: { x: 200, y: 100 },
            });
          }}
        >
          Add Simple Box
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {circuitBoard.cables.map((c) => (
          <div key={c.id}>{JSON.stringify(c)}</div>
        ))}
      </div>
    </div>
  );
};

export default DevPanel;
