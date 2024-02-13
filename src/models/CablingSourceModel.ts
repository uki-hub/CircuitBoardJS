import { ComponentType } from "./_Types";

export default interface CablingSourceModel {
  newCableId: string;
  fromId?: string;
  fromComponentType: ComponentType;
}
