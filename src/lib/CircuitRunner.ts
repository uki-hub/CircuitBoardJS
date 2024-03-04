import ConnectedSourceModel from "../models/ConnectedSourceModel";
import { ComponentType } from "../models/_Types";
import useCircuitBoard from "../stores/useCircuitBoard";

const CircuitRunner = () => {
  const { cables, components } = useCircuitBoard.getState();

  const powers = components.filter((c) => c.type == "Power");

  if (powers.length < 1) return;

  // loop powers(root)
  for (let iPower = 0; iPower < powers.length; iPower++) {
    const power = powers[iPower];

    const connectedSources = power.pins[0].connectedSources;

    for (let iSource = 0; iSource < connectedSources.length; iSource++) {
      const source = connectedSources[iSource];

      connectTo({
        root: true,
        from: source,
        to: {
          id: source.cableId,
          type: "cable",
        },
        status: {
          active: true,
          current: 0,
          voltage: 240,
        },
      });
    }
  }
};

interface ConnectToProps {
  root: boolean;
  from: ConnectedSourceModel;
  to: {
    type: ComponentType;
    id: string;
  };
  status: {
    active: boolean;
    voltage: number;
    current: number;
  };
}

const connectTo = (props: ConnectToProps) => {
  const { cables, components } = useCircuitBoard.getState();
};
