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
  state,
  runningEvents,
  prompts,
}: BaseComponentProps<S, P>) => {
  const { isRunning, frameComponentId, componentClickHandler, componentDragMoveHandler, componentDragEndHandler, updateComponentState } =
    useCircuitBoard(
      useShallow((state) => ({
        isRunning: state.isRunning,
        frameComponentId: state.frameComponentId,
        componentClickHandler: state.componentClickHandler,
        componentDragMoveHandler: state.componentDragMoveHandler,
        componentDragEndHandler: state.componentDragEndHandler,
        updateComponentState: state.updateComponentState,
      }))
    );

  const showFrame = id == frameComponentId;

  const dragMoveHandler = () => {
    componentDragMoveHandler(id);
  };

  const dragEndHandler = () => {
    componentDragEndHandler(id);
  };

  const clickHandler = () => {
    if (isRunning && runningEvents && runningEvents.click) {
      updateComponentState(id, runningEvents.click(state));
    } else {
      componentClickHandler(id);
    }
  };

  useEffect(() => {
    console.log(`${id} rendering...`);
  }, [id == frameComponentId]);

  return (
    <Group
      componentType="component"
      id={id}
      draggable={showFrame}
      {...pos}
      onDragMove={dragMoveHandler}
      onDragEnd={dragEndHandler}
      onClick={clickHandler}
    >
      {children}
      <PinConnector.fromArray componentId={id} pins={pins} />
      <Frame show={showFrame} prompts={prompts(state)} componentHeight={height} componentWidth={width} />
    </Group>
  );
};

export type { BaseComponentCreateProps };

export default BaseComponent;
