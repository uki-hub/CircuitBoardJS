export default interface CablingSourceModel {
  newCableId: string;
  fromCableId?: string;
  fromPinId?: string;
  fromComponentId?: string;
  isFromCable: boolean;
  isFromPin: boolean;
  isFromComponent: boolean;
}
