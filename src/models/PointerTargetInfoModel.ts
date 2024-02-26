import { ComponentType } from "./_Types";

export default interface PointerTargetInfoModel {
  id: string;
  targetType: ComponentType;
  componentId?: string;
}
