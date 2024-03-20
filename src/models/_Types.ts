type ComponentType = "board" | "cable" | "component" | "pin" | "frame";

type CollectionType = "SimpleBox" | "Power" | "Switch";

type DragSourceType = "collection";

type CableConnectedByType = "from" | "to";

type PinType = "in" | "out";

type ComponentEventType = "click" | "mouseDown" | "mouseUp";

type ComponentRunningEventType = "click";

type RotateByType = 0 | 90 | 180 | 270 | 360;

export type { ComponentType, CollectionType, DragSourceType, CableConnectedByType, PinType, ComponentEventType, ComponentRunningEventType, RotateByType };
