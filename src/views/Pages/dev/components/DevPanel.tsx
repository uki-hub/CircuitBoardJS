import useCircuitBoard from "../../../../stores/useCircuitBoard";

const DevPanel = () => {
  const circuitBoard = useCircuitBoard();

  return (
    <div className="w-full h-full overflow-y-auto bg-green-500">
      <div className="flex flex-col gap-2">
        {circuitBoard.cables.map((c) => (
          <div key={c.id}>{JSON.stringify(c)}</div>
        ))}
      </div>
    </div>
  );
};

export default DevPanel;
