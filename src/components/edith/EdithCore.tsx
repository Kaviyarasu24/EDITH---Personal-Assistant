import { RobotModel3D } from "./RobotModel3D";

interface EdithCoreProps {
  isActive: boolean;
  isProcessing?: boolean;
}

export function EdithCore({ isActive, isProcessing = false }: EdithCoreProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 450, height: 450 }}>
      <RobotModel3D />
    </div>
  );
}
