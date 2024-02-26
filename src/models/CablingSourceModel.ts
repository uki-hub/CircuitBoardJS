import { ComponentType } from "./_Types";

export default interface CablingSourceModel {
  newCableId: string;
  type: ComponentType;
  id: string;
  fromComponentId?: string;
}
