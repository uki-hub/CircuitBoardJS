const CollectionPanel = () => {
  return (
    <div className="flex flex-col w-[250px] h-full">
      <div className="flex flex-col items-start w-full px-2 py-2 border-b text-center font-semibold">
        <p className="text-lg">Component Collections</p>
        <p className="text-sm text-gray-400">10 Components</p>
        <input className="w-full border px-1.5 py-1 mt-2 rounded text-sm outline-none text-gray-500" placeholder="Resistor..." />
      </div>
      <div className="grid grid-cols-2 overflow-y-scroll">
        <div className="w-full h-[125px] bg-blue-200"></div>
        <div className="w-full h-[125px] bg-blue-300"></div>
        <div className="w-full h-[125px] bg-blue-400"></div>
        <div className="w-full h-[125px] bg-blue-500"></div>
      </div>
    </div>
  );
};

export default CollectionPanel;
