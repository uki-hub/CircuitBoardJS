import { Group, Text } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";

interface PromptsProps {
  show: boolean;
  prompts: Record<string, any>;
  componentHeight: number;
  componentWidth: number;
  componentRotation: number;
}

const Prompts = ({ show, prompts, componentHeight, componentWidth, componentRotation }: PromptsProps) => {
  const { boardInfo } = useCircuitBoard.getState();

  if (!show) return <></>;

  const h = componentHeight + boardInfo.gridSize;

  let xFrame = 0;
  let yFrame = 0;
  switch (componentRotation) {
    case 0:
    case 360:
      break;

    case 90:
      if (componentWidth == componentHeight) {
        xFrame = -componentWidth;
      } else {
        xFrame = -(componentWidth / 2);
        yFrame = componentWidth == componentHeight ? 0 : boardInfo.gridSize;
      }

      break;

    case 180:
      xFrame = -componentWidth;
      yFrame = -componentHeight;
      break;

    case 270:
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
