type ComponentType = "board" | "cable" | "component" | "pin" | "frame";

type CollectionType = "SimpleBox" | "Power" | "Switch" | "LED";

type DragSourceType = "collection";

type CableConnectedByType = "from" | "to";

type PinType = "in" | "out";

type ComponentEventType = "click" | "mouseDown" | "mouseUp";

type ComponentRunningEventType = "click";

type RotateByType = 0 | 90 | 180 | 270 | 360;

type BoardModeType = "editing" | "removing" | "running";

export type {
  ComponentType,
  CollectionType,
  DragSourceType,
  CableConnectedByType,
  PinType,
  ComponentEventType,
  ComponentRunningEventType,
  RotateByType,
  BoardModeType,
};
