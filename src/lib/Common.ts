import DragPayloadModel from "../models/DragPayloadModel";
import { DragSourceType } from "../models/_Types";

const createDragPayload = (source: DragSourceType, payload: object): string => {
  const _payload: DragPayloadModel<String> = {
    source,
    payload: JSON.stringify(payload),
  };

  return JSON.stringify(_payload);
};

const parseDragPayload = <T>(payload: string): DragPayloadModel<T> => {
  const parsed = JSON.parse(payload) as DragPayloadModel;

  return {
    source: parsed.source,
    payload: JSON.parse(parsed.payload) as T,
  };
};



export { createDragPayload, parseDragPayload };
