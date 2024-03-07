import ElectricalPayloadModel from "../models/ElectricalStatusModel";
import { ComponentType } from "../models/_Types";
import useCircuitBoard from "../stores/useCircuitBoard";

interface ConnectToProps {
  root: boolean;
  cableId: string;
  from: {
    type: ComponentType;
    id: string;
    componentId?: string;
  };
  to: {
    type: ComponentType;
    id: string;
    componentId?: string;
  };
  payload: ElectricalPayloadModel;
}

const CircuitRunner = () => {
  const { components } = useCircuitBoard.getState();

  const powers = components.filter((c) => c.type == "Power");

  if (powers.length < 1) return;

  // loop powers(root)
  for (let iPower = 0; iPower < powers.length; iPower++) {
    const power = powers[iPower];

    const connectedSources = power.pins[0].connectedSources;

    //loop every cable connected to this power, connected as root
    for (let iSource = 0; iSource < connectedSources.length; iSource++) {
      const source = connectedSources[iSource];

      connectTo({
        root: true,
        from: {
          id: power.pins[0].id,
          componentId: power.id,
          type: "pin",
        },
        to: {
          id: source.cableId,
          type: "cable",
        },
        payload: {
          active: true,
          current: 0,
          voltage: 240,
        },
      });
    }
  }
};

const connectTo = (props: ConnectToProps) => {
  const set = useCircuitBoard.setState;
  const { cables, components } = useCircuitBoard.getState();

  //handle connected from
  //idk, maybe we need from Props only for the electricalPayload status
  switch (props.from.type) {
    case "pin":
      break;

    case "cable":
      break;
  }

  //handle connected to, payload electrical
  switch (props.to.type) {
    case "pin":
      //run the component logic of this pin
      //the update component props from the logic result
      //if the result doesnt make eg. pin1 active then ignore
      //if the result make eg. pin1 activated then connectTo to all connectedResource from the pin with updated payload
      break;

    case "cable":
      //continue previous electricalPayload to all connectedCables exclude itself(cableId)
      //pass root props as false, because its only true if the cable from pin

      break;
  }


  // const connectedCableIndex = cables.findIndex((c) => c.id == props.from.id);
  // const connectedCable = cables[connectedCableIndex];

  // if (!connectedCable.connectedPin) {
  //   const connectedComponentIndex = components.findIndex((c) => c.id == connectedCable.connectedPin?.componentId);
  //   const connectedComponent = components[connectedComponentIndex];

  //   const updatedPins = [...connectedComponent.pins];
  //   const updatedPinIndex = updatedPins.findIndex((u) => u.id == connectedCable.connectedPin?.id);

  //   updatedPins[updatedPinIndex] = {
  //     ...updatedPins[updatedPinIndex],
  //     active: props.payload.active,
  //   };

  //   const logicResult = connectedComponent.logic(connectedComponent.state, updatedPins);

  //   set((state) => {
  //     state.components[connectedComponentIndex].state = logicResult.state;
  //     state.components[connectedComponentIndex].pins = logicResult.pins;
  //   });

  //   for (let i = 0; i < logicResult.pins.length; i++) {
  //     const pin = logicResult.pins[i];

  //     if (!pin.active) continue;

  //     for (let j = 0; j < pin.connectedSources.length; j++) {
  //       const source = pin.connectedSources[j];

  //       connectTo({
  //         root: true,
  //         from: {
  //           id: pin.id,
  //           componentId: connectedComponent.id,
  //           type: "pin",
  //         },
  //         to: {
  //           id: source.cableId,
  //           type: "cable",
  //         },
  //         payload: props.payload,
  //       });
  //     }
  //   }
  // }

  // set((state) => {
  //   state.cables[connectedCableIndex].payload = props.payload;
  // });

  // //cable to cable
  // for (let i = 0; i < connectedCable.connectedCableIds.length; i++) {
  //   const cableTargetId = connectedCable.connectedCableIds[i];

  //   connectTo({
  //     root: false,
  //     payload: props.payload,
  //     from: {
  //       id: connectedCable.id,
  //       type: "cable",
  //     },
  //     to: {
  //       id: cableTargetId,
  //       type: "cable",
  //     },
  //   });
  // }
};

export { CircuitRunner };
