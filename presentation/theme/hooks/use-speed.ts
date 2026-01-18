import { useState } from "react";

interface UseSpeedProps {
  initialValue?: number;
}

export const useSpeed = ({ initialValue = 1 }: UseSpeedProps) => {
    const [speed, setSpeed] = useState(initialValue);

  return {
    speed,
    setSpeed,
  };
}