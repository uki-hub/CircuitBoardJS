import { Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { RotateByType } from "../../../models/_Types";

interface FrameProps extends React.PropsWithChildren {
  show: boolean;
  componentWidth: number;
  componentHeight: number;
  componentRotation: RotateByType;
  prompts: Record<string, any>;
}

const Frame = ({ show, componentHeight, componentWidth, componentRotation }: FrameProps) => {
  if (!show) return <></>;

  const { boardInfo, closeFrame } = useCircuitBoard.getState();

  const h = componentHeight + boardInfo.gridSize;
  const w = componentWidth + boardInfo.gridSize;

  // const xFrame = 0 - boardInfo.gridSize / 2;
  // const yFrame = 0 - boardInfo.gridSize / 2;
  let xFrame = 0;
  let yFrame = 0;

  xFrame -= boardInfo.gridSize / 2;
  yFrame -= boardInfo.gridSize / 2;

  return <Rect componentType="frame" x={xFrame} y={yFrame} width={w} height={h} stroke="blue" strokeWidth={0.5} onClick={closeFrame} />;
};

export default Frame;
