import PinConnectorModel from "../../../models/PinConnectorModel";
import PinConnector from "./PinConnector";

interface ConnectorsProps extends React.PropsWithChildren {
  pins: PinConnectorModel[];
}

const Connectors = (props: ConnectorsProps) => {
  return (
    <>
      {props.pins.map((pin, i) => (
        <PinConnector key={i} pin={pin} />
      ))}
    </>
  );
};

export default Connectors;
