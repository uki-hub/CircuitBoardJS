import { memo, PropsWithChildren, useEffect, useState } from "react";
import { Group, Rect, Text } from "react-konva";
import ComponentModel from "../../../models/ComponentModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import PositionModel from "../../../models/PositionModel";
import PinConnector from "./PinConnector";
import Frame from "./Frame";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";
import Prompts from "./Prompts";

interface BaseComponentProps<S extends BaseComponentStateModel, P extends BaseComponentPromptModel> extends PropsWithChildren, ComponentModel<S, P> {}

interface BaseComponentCreateProps {
  initialPos: PositionModel;
}

const BaseComponent = <S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never>({
  id,
  pos,
  rotation,
  pins,
  children,
  height,
  width,
  offsetPos,
  prompts,
}: BaseComponentProps<S, P>) => {
  const { mode, frameComponentId, componentClickHandler, componentDragMoveHandler, componentDragEndHandler } = useCircuitBoard(
    useShallow((state) => ({
      mode: state.mode,
      frameComponentId: state.frameComponentId,
      componentClickHandler: state.componentClickHandler,
      componentDragMoveHandler: state.componentDragMoveHandler,
      componentDragEndHandler: state.componentDragEndHandler,
      updateComponentState: state.updateComponentState,
      rotateComponent: state.rotateComponent,
      removeComponent: state.removeComponent,
    }))
  );

  const [hovering, setHovering] = useState(false);

  const showFrame = id == frameComponentId;

  const isRemoving = mode == "removing";

  const dragMoveHandler = () => componentDragMoveHandler(id);

  const dragEndHandler = () => componentDragEndHandler(id);

  const mouseMoveHandler = () => {
    if (!isRemoving) return;

    setHovering(true);
  };

  const mouseLeaveHandler = () => {
    if (!isRemoving) return;

    setHovering(false);
  };

  const clickHandler = () => componentClickHandler(id);

  useEffect(() => console.log(`${id} rendering...`), []);

  return (
    <Group
      componentType="component"
      id={id}
      draggable={showFrame}
      {...pos}
      opacity={isRemoving && hovering ? 0.5 : 1}
      onClick={clickHandler}
      onDragMove={dragMoveHandler}
      onDragEnd={dragEndHandler}
      onMouseMove={mouseMoveHandler}
      onMouseLeave={mouseLeaveHandler}
    >
      <Group rotation={rotation}>
        {children}
        <PinConnector.fromArray componentId={id} pins={pins} />
        <Frame show={showFrame} prompts={prompts(id)} componentHeight={height} componentWidth={width} componentOffsetPos={offsetPos} />
      </Group>
      <Prompts
        show={showFrame}
        prompts={prompts(id)}
        componentHeight={height}
        componentWidth={width}
        componentRotation={rotation}
        componentOffsetPos={offsetPos}
      />
    </Group>
  );
};

BaseComponent.CreateBasePrompt = (componentId: string): BaseComponentPromptModel => {
  const { removeComponent, rotateComponent } = useCircuitBoard.getState();

  return {
    remove: () => removeComponent(componentId),
    rotate: () => rotateComponent(componentId, 90),
  };
};

export type { BaseComponentCreateProps };

export default BaseComponent;
