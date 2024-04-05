import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { CollectionType } from "../models/_Types";
import CollectionModel from "../models/CollectionModel";
import SimpleBox from "../assets/collections/SimpleBox.png";
import Switch from "../assets/collections/switch.gif";
import Led from "../assets/collections/led.gif";

interface collectionState {
  collections: Record<CollectionType, CollectionModel>;
}

const useCollection = create(
  immer<collectionState>((set, get) => ({
    collections: {
      SimpleBox: {
        type: "SimpleBox",
        displayName: "Simple Box",
        imageUrl: SimpleBox,
      },
      Power: {
        type: "Power",
        displayName: "Power",
        imageUrl: "https://cdn11.bigcommerce.com/s-11317/images/stencil/1280x1280/products/631/3547/W07DR__25031.1265020890.jpg",
      },
      Switch: {
        type: "Switch",
        displayName: "Switch",
        imageUrl: Switch,
      },
      LED: {
        type: "LED",
        displayName: "LED",
        imageUrl: Led,
      },
    },
  }))
);

export default useCollection;
