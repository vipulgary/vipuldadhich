export type Size = "small" | "medium" | "large";

export const sizes: { id: Size; label: string; hint: string }[] = [
  { id: "small", label: "Small", hint: "Tool or automation" },
  { id: "medium", label: "Medium", hint: "Feature or integration" },
  { id: "large", label: "Large", hint: "Platform or programme" },
];
