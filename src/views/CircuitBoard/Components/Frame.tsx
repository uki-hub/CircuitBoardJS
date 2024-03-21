import { Rect, Text } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { RotateByType } from "../../../models/_Types";

interface FrameProps extends React.PropsWithChildren {
  show: boolean;
  componentWidth: number;
  componentHeight: number;
  componentRotation: RotateByType;
  prompts: Record<string, any>;
}

const Frame = ({ show, componentHeight, componentWidth, componentRotation, prompts }: FrameProps) => {
  if (!show) return <></>;

  const { boardInfo, closeFrame } = useCircuitBoard.getState();

  const promptKeys = Object.keys(prompts);

  const h = componentHeight + boardInfo.gridSize;
  const w = componentWidth + boardInfo.gridSize;

  // const xFrame = 0 - boardInfo.gridSize / 2;
  // const yFrame = 0 - boardInfo.gridSize / 2;
  let xFrame = 0;
  let yFrame = 0;

  switch (componentRotation) {
    case 0:
    case 360:
      break;

    case 90:
      xFrame = -((componentWidth * 2) / 2);
      break;

    case 180:
      xFrame = -((componentWidth * 2) / 2);
      yFrame = -((componentHeight * 2) / 2);
      break;

    case 270:
      yFrame = -((componentHeight * 2) / 2);
      break;
  }

  xFrame -= boardInfo.gridSize / 2;
  yFrame -= boardInfo.gridSize / 2;

  const calculateActionYpos = (i: number) => yFrame + h + (i + 1) * 10 + i * 10;

  return (
    <>
      <Rect componentType="frame" x={xFrame} y={yFrame} width={w} height={h} stroke="blue" strokeWidth={0.5} onClick={closeFrame} />
      {promptKeys.map((k, i) => (
        <Text key={i} x={xFrame} y={calculateActionYpos(i)} text={k} onClick={prompts[k]} />
      ))}
    </>
  );
};

export default Frame;
