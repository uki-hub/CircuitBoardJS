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
  const { frameComponentId, componentClickHandler, componentDragMoveHandler, componentDragEndHandler } = useCircuitBoard(
    useShallow((state) => ({
      frameComponentId: state.frameComponentId,
      componentClickHandler: state.componentClickHandler,
      componentDragMoveHandler: state.componentDragMoveHandler,
      componentDragEndHandler: state.componentDragEndHandler,
    }))
  );

  const showFrame = id == frameComponentId;

  useEffect(() => {
    console.log(`${id} rendering...`);
  }, [id == frameComponentId]);

  return (
    <Group
      componentType="component"
      id={id}
      draggable={showFrame}
      {...pos}
      onDragMove={(_) => componentDragMoveHandler(id)}
      onDragEnd={(_) => componentDragEndHandler(id)}
      onClick={(_) => componentClickHandler(id)}
    >
      {children}
      <PinConnector.fromArray componentId={id} pins={pins} />
      <Frame show={showFrame} prompts={{ Hapus: () => alert("Hapus"), Hide: () => alert("Hide") }} componentHeight={height} componentWidth={width} />
    </Group>
  );
};

export type { BaseComponentCreateProps };

export default BaseComponent;
