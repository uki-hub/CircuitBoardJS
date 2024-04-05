import { Text } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import PositionModel from "../../../models/PositionModel";

interface PromptsProps {
  show: boolean;
  prompts: Record<string, any>;
  componentHeight: number;
  componentWidth: number;
  componentRotation: number;
  componentOffsetPos?: PositionModel;
}

const Prompts = ({ show, prompts, componentHeight, componentWidth, componentRotation, componentOffsetPos }: PromptsProps) => {
  const { boardInfo } = useCircuitBoard.getState();

  if (!show) return <></>;

  const h = componentHeight + boardInfo.gridSize;

  let xFrame = 0;
  let yFrame = 0;
  switch (componentRotation) {
    case 0:
    case 360:
      yFrame = componentOffsetPos?.y ?? 0;
      break;

    case 90:
      if (componentWidth == componentHeight) {
        xFrame = -componentWidth;
      } else {
        xFrame = -(componentWidth / 2) - (componentOffsetPos?.y ?? 0);
        yFrame = componentWidth == componentHeight ? 0 : boardInfo.gridSize;
      }
      break;

    case 180:
      xFrame = -componentWidth;
      yFrame = -componentHeight - (componentOffsetPos?.y ?? 0);
      break;

    case 270:
      xFrame = componentOffsetPos?.y ?? 0;
      yFrame = -componentHeight;
      break;
  }

  xFrame -= boardInfo.gridSize / 2;
  yFrame -= boardInfo.gridSize / 2;

  const calculateActionYpos = (i: number) => yFrame + h + (i + 1) * 10 + i * 10;

  const promptKeys = Object.keys(prompts);

  return (
    <>
      {promptKeys.map((k, i) => (
        <Text key={i} x={xFrame} y={calculateActionYpos(i)} text={k} onClick={prompts[k]} />
      ))}
    </>
  );
};

export default Prompts;
