import { PropsWithChildren, useEffect } from "react";
import { Group } from "react-konva";
import ComponentModel from "../../../models/ComponentModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import PositionModel from "../../../models/PositionModel";
import PinConnector from "./PinConnector";
import Frame from "./Frame";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

interface BaseComponentProps<S extends BaseComponentStateModel, P extends BaseComponentPromptModel> extends PropsWithChildren, ComponentModel<S, P> {}

// interface BaseComponentCreateProps<S extends BaseComponentStateModel, P extends BaseComponentPromptModel> {
//   id: string;
//   pos: PositionModel;
//   pins: PinConnectorModel[];
//   logic: (state: S) => S;
//   events: Record<ComponentEventType, (state: S) => S>;
//   prompts: (state: S) => P;
//   state: S;
// }

interface BaseComponentCreateProps {
  initialPos: PositionModel;
}

const BaseComponent = <S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never>({
  id,
  pos,
  pins,
  children,
  height,
  width,
}: BaseComponentProps<S, P>) => {
  const { frameComponentId, componentClickHandler } = useCircuitBoard(
    useShallow((state) => ({
      frameComponentId: state.frameComponentId,
      componentClickHandler: state.componentClickHandler,
    }))
  );

  const showFrame = id == frameComponentId;

  useEffect(() => {
    console.log(`${id} rendering...`);
  });

  return (
    <Group
      componentType="component"
      id={id}
      {...pos}
      // ref={groupRef}
      // draggable={showFrame}
      // onDragMove={dragMoveHandler}
      // onDragEnd={dragEndHandler}
      onClick={(_) => componentClickHandler(id)}
    >
      {children}
      <PinConnector.fromArray pins={pins} />
      <Frame show={showFrame} prompts={{ Hapus: () => alert("Hapus"), Hide: () => alert("Hide") }} componentHeight={height} componentWidth={width} />
    </Group>
  );
};

export type { BaseComponentCreateProps };

export default BaseComponent;
