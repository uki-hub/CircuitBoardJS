import { DragSourceType } from "./_Types";

export default interface DragPayloadModel<T = never> {
  source: DragSourceType;
  payload: T;
}
