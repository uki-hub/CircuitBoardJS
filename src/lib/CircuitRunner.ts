import ElectricalPayloadModel from "../models/ElectricalStatusModel";
import { ComponentType } from "../models/_Types";
import useCircuitBoard from "../stores/useCircuitBoard";
import ComponentModel from "../models/ComponentModel";
import BaseComponentStateModel from "../models/BaseComponentStateModel";

interface ConnectToProps {
  root: {
    pinId: string;
    componentId: string;
  };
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
  const { components, run } = useCircuitBoard.getState();

  run();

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
        root: {
          pinId: power.pins[0].id,
          componentId: power.id,
        },
        from: {
          id: power.pins[0].id,
          componentId: power.id,
          type: "pin",
        },
        to: {
          id: source.cableId,
          type: "cable",
        },
        //payload should be get from power component collection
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
      //update component state from the logic result
      //if the result doesnt make eg. pin1 active then ignore
      //if the result make eg. pin1(output) activated then connectTo to all connectedResource from the pin with updated payload
      const componentIndex = components.findIndex((c) => c.id == props.to.componentId);
      const component = components[componentIndex];

      const pinIndex = component.pins.findIndex((p) => p.id == props.to.id);

      let resultState: BaseComponentStateModel | undefined;

      //update the running state of component and pin
      set((state) => {
        state.components[componentIndex].running = {
          status: props.payload,
        };

        state.components[componentIndex].pins[pinIndex].running = {
          status: props.payload,
        };

        const updatedComponent = state.components[componentIndex];

        const result = component.logic(updatedComponent.state, updatedComponent.pins);

        state.components[componentIndex].state = result.state;

        resultState = result.state as BaseComponentStateModel;
      });

      if (resultState?.active) {
        const outputPins = component.pins.filter((p) => p.type == "out");

        for (let i = 0; i < outputPins.length; i++) {
          const outputPin = outputPins[i];

          for (let j = 0; j < outputPin.connectedSources.length; j++) {
            const outputConnectedCable = outputPin.connectedSources[j];

            connectTo({
              root: {
                pinId: outputPin.id,
                componentId: component.id,
              },
              from: {
                id: outputPin.id,
                type: "pin",
                componentId: component.id,
              },
              to: {
                id: outputConnectedCable.cableId,
                type: "cable",
              },
              payload: props.payload,
            });
          }
        }
      }
      break;

    case "cable":
      //continue previous electricalPayload to all connectedCables exclude itself(cableId)
      //pass root props as false, because its only true if the cable from pin
      //connect to all connectedCables then check if the cable connectedTo pid (pararell cables case -|-|- )

      const cableIndex = cables.findIndex((c) => c.id == props.to.id);
      const cable = cables[cableIndex];

      //update the running state
      set((state) => {
        state.cables[cableIndex].running = {
          status: props.payload,
        };
      });

      //check if the current cable has connected Pin
      //if connecedPin is not null then run the component logic from connectedPin
      if ((cable.connectedPins ?? []).length > 0) {
        const pins = cable.connectedPins!;

        for (let i = 0; i < pins.length; i++) {
          const connectedPin = pins[i];

          const componentIndex = components.findIndex((c) => c.id == connectedPin.componentId);
          const component = components[componentIndex];

          const pinIndex = component.pins.findIndex((p) => p.id == connectedPin.id);
          const pin = component.pins[pinIndex];

          //if the connected pin type is out ignore
          if (pin.type == "out") continue;

          //if the pin connected the same as root ignore for case pin to pin o---o
          if (connectedPin.id == props.root.pinId) continue;

          connectTo({
            root: props.root,
            from: {
              id: cable.id,
              type: "cable",
            },
            to: {
              id: pin.id,
              type: "pin",
              componentId: component.id,
            },
            payload: props.payload,
          });
        }
      }

      //loop all connected cables first
      for (let i = 0; i < cable.connectedCableIds.length; i++) {
        const cableId = cable.connectedCableIds[i];

        //skip self loop
        if (cableId == props.to.id) continue;

        //skip infinite loop from root
        if (cableId == props.from.id) continue;

        connectTo({
          root: props.root,
          from: props.to,
          to: {
            id: cableId,
            type: "cable",
          },
          payload: props.payload,
        });
      }

      break;
  }
};

export { CircuitRunner };
