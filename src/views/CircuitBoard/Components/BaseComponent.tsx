import { PropsWithChildren } from "react";
import { Group } from "react-konva";
import ComponentModel from "../../../models/ComponentModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import PinConnector from "./PinConnector";
import PositionModel from "../../../models/PositionModel";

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

interface BaseComponentCreateProps<S extends BaseComponentStateModel> {
  initialPos: PositionModel;
  initialState?: S;
}

const BaseComponent = <S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never>({
  id,
  pos,
  pins,
  children,
}: BaseComponentProps<S, P>) => {
  return (
    <Group
      componentType="component"
      id={id}
      {...pos}
      // ref={groupRef}
      // draggable={showFrame}
      // onDragMove={dragMoveHandler}
      // onDragEnd={dragEndHandler}
      // onClick={clickHandler}
    >
      {children}
      <PinConnector.fromArray pins={pins} />
      {/* <Frame
        show={showFrame}
        prompts={{ Hapus: () => alert("Hapus"), Hide: () => alert("Hide") }}
        componentHeight={height}
        componentWidth={width}
        getParentPosition={() => ({
          x: groupRef.current?.x() ?? 0,
          y: groupRef.current?.y() ?? 0,
        })}
      /> */}
    </Group>
  );
};

export type { BaseComponentCreateProps };

export default BaseComponent;
