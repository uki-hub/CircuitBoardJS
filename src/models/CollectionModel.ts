import { CollectionType } from "./_Types";

export default interface CollectionModel {
  type: CollectionType;
  displayName: string;
  imageUrl?: string;
}
