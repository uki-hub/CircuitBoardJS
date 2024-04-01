import useCircuitBoard from "../../../../stores/useCircuitBoard";

const DevControl = () => {
  const { components, cables } = useCircuitBoard();

  return (
    <div className="flex gap-3 p-4">
      <button onClick={() => console.log(components)} className="border bg-slate-100 p-2 active:bg-slate-200">
        Log Components
      </button>
      <button onClick={() => console.log(cables)} className="border bg-slate-100 p-2 active:bg-slate-200">
        Log Cables
      </button>
    </div>
  );
};

export default DevControl;
