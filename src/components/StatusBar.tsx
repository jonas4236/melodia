import type { ToolType } from "../types"

interface StatusBarProps {
  tool: ToolType
  hex: string
  pixelSize: number
  zoom: number
}

const StatusBar: React.FC<StatusBarProps> = ({ tool, hex, pixelSize }) => {
  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2 text-sm text-gray-500">
      <div className="flex justify-between items-center">
        <span>
          Melodia | Tool: {tool} | Pixel Size: {pixelSize}px | Color: {hex}
        </span>
        <span>A simple pixel drawing with 8-bits</span>
      </div>
    </div>
  )
}

export default StatusBar