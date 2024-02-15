import { PropsWithChildren } from "react";
import { Group } from "react-konva";
import ComponentModel from "../../../models/ComponentModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import Connectors from "./Connectors";

interface BaseComponentProps<S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never>
  extends PropsWithChildren,
    ComponentModel<S, P> {}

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
      <Connectors pins={pins} />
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

export default BaseComponent;
