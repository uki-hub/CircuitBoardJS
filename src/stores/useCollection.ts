import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { CollectionType } from "../models/_Types";
import CollectionModel from "../models/CollectionModel";
import switchOff from "../assets/collections/switch_on.png";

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
      Power: {
        type: "Power",
        displayName: "Power",
        imageUrl: "https://cdn11.bigcommerce.com/s-11317/images/stencil/1280x1280/products/631/3547/W07DR__25031.1265020890.jpg",
      },
      Switch: {
        type: "Switch",
        displayName: "Switch",
        imageUrl: switchOff,
      },
    },
  }))
);

export default useCollection;
