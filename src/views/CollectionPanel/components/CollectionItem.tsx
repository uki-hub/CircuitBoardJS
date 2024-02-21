import { DragEvent } from "react";
import CollectionModel from "../../../models/CollectionModel";
import { createDragPayload } from "../../../lib/Common";

const CollectionItem = ({ data }: { data: CollectionModel }) => {
  const dragStartHandler = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("dragData", createDragPayload("collection", data));
  };

  return (
    <div draggable className="w-full h-[125px] text-center" onDragStart={dragStartHandler}>
      <div className="flex flex-col w-full h-full border rounded overflow-hidden">
        <img draggable="false" className="w-full h-[75px] object-contain select-none" src={data.imageUrl} />
        <p className="flex justify-center items-center h-full text-sm break-words line-clamp-2 bg-white">{data.displayName}</p>
      </div>
    </div>
  );
};

export default CollectionItem;
