import { Rect, Text } from "react-konva";
import PositionModel from "../../../models/PositionModel";
import useCircuitBoard from "../../../stores/useCircuitBoard";

interface FrameProps extends React.PropsWithChildren {
  show: boolean;
  componentWidth: number;
  componentHeight: number;
  prompts: Record<string, any>;
}

const Frame = ({ show, componentHeight, componentWidth, prompts }: FrameProps) => {
  if (!show) return <></>;

  const { boardInfo } = useCircuitBoard();

  const promptKeys = Object.keys(prompts);

  const h = componentHeight + boardInfo.gridSize;
  const w = componentWidth + boardInfo.gridSize;

  const xFrame = 0 - boardInfo.gridSize / 2;
  const yFrame = 0 - boardInfo.gridSize / 2;

  const calculateActionYpos = (i: number) => yFrame + h + (i + 1) * 10 + i * 10;

  return (
    <>
      <Rect componentType="frame" x={xFrame} y={yFrame} width={w} height={h} stroke="blue" strokeWidth={0.5} />
      <Rect fill="blue">
        {promptKeys.map((k, i) => (
          <Text key={i} x={xFrame} y={calculateActionYpos(i)} text={k} onClick={prompts[k]} />
        ))}
      </Rect>
    </>
  );
};

export default Frame;
