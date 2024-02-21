import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { CollectionType } from "../models/_Types";
import CollectionModel from "../models/CollectionModel";

interface collectionState {
  collections: Record<CollectionType, CollectionModel>;
}

const useCollection = create(
  immer<collectionState>((set, get) => ({
    collections: {
      SimpleBox: {
        type: "SimpleBox",
        displayName: "Simple Box",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/archive/e/ee/20130130060659%21Resistor_symbol_America.svg",
      },
    },
  }))
);

export default useCollection;
