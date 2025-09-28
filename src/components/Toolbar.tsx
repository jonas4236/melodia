import { useState } from 'react'
import { Block } from '@uiw/react-color'
import type { ToolType } from '../types'

interface ToolbarProps {
  tool: ToolType
  setTool: (tool: ToolType) => void
  hex: string
  setHex: (hex: string) => void
  pixelSize: number
  setPixelSize: (size: number) => void
  showGrid: boolean
  setShowGrid: (show: boolean) => void
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  resetView: () => void
  canvasRef: React.RefObject<HTMLCanvasElement | null>
}

const Toolbar: React.FC<
  ToolbarProps
> = ({
  tool,
  setTool,
  hex,
  setHex,
  pixelSize,
  setPixelSize,
  showGrid,
  setShowGrid,
  zoom,
  setZoom,
  resetView,
  canvasRef,
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false)

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Tools Section */}
        <ToolsSection tool={tool} setTool={setTool} />

        {/* Pixel Art Settings */}
        <PixelSettings
          pixelSize={pixelSize}
          setPixelSize={setPixelSize}
          showGrid={showGrid}
          setShowGrid={setShowGrid}
        />

        {/* Zoom Controls */}
        <ZoomControls zoom={zoom} setZoom={setZoom} resetView={resetView} />

        {/* Color Picker */}
        <ColorPicker
          hex={hex}
          setHex={setHex}
          showColorPicker={showColorPicker}
          setShowColorPicker={setShowColorPicker}
        />

        {/* Actions */}
        <Actions canvasRef={canvasRef} />
      </div>
    </div>
  )
}

// Sub-components
const ToolsSection: React.FC<{
  tool: ToolType
  setTool: (tool: ToolType) => void
}> = ({ tool, setTool }) => (
  <div className="flex items-center gap-2 border-r border-gray-300 pr-4">
    <button
      onClick={() => setTool('pen')}
      className={`p-2 rounded-lg transition-colors ${
        tool === 'pen'
          ? 'bg-blue-100 text-blue-600 border border-blue-200'
          : 'hover:bg-gray-100 text-gray-600'
      }`}
      title="Pixel Brush"
    >
      🖌️
    </button>
    <button
      onClick={() => setTool('eraser')}
      className={`p-2 rounded-lg transition-colors ${
        tool === 'eraser'
          ? 'bg-blue-100 text-blue-600 border border-blue-200'
          : 'hover:bg-gray-100 text-gray-600'
      }`}
      title="Pixel Eraser"
    >
      🧹
    </button>
    <button
      onClick={() => setTool('pan')}
      className={`p-2 rounded-lg transition-colors ${
        tool === 'pan'
          ? 'bg-blue-100 text-blue-600 border border-blue-200'
          : 'hover:bg-gray-100 text-gray-600'
      }`}
      title="Pan Tool"
    >
      ✋
    </button>
  </div>
)

const PixelSettings: React.FC<{
  pixelSize: number
  setPixelSize: (size: number) => void
  showGrid: boolean
  setShowGrid: (show: boolean) => void
}> = ({ pixelSize, setPixelSize, showGrid, setShowGrid }) => (
  <div className="flex items-center gap-2 border-r border-gray-300 pr-4">
    <span className="text-sm text-gray-600">Pixel Size:</span>
    <select
      value={pixelSize}
      onChange={(e) => setPixelSize(Number(e.target.value))}
      className="px-2 py-1 border border-gray-300 rounded text-sm"
    >
      <option value={4}>4px</option>
      <option value={8}>8px</option>
      <option value={16}>16px</option>
      <option value={32}>32px</option>
    </select>
    <label className="flex items-center gap-1 text-sm">
      <input
        type="checkbox"
        checked={showGrid}
        onChange={(e) => setShowGrid(e.target.checked)}
      />
      Grid
    </label>
  </div>
)

const ZoomControls: React.FC<{
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  resetView: () => void
}> = ({ zoom, setZoom, resetView }) => (
  <div className="flex items-center gap-2 border-r border-gray-300 pr-4">
    <button
      onClick={() => setZoom((prev) => Math.min(prev * 1.2, 20))}
      className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
    >
      +
    </button>
    <span className="text-sm text-gray-600 min-w-[50px] text-center">
      {Math.round(zoom * 100)}%
    </span>
    <button
      onClick={() => setZoom((prev) => Math.max(prev * 0.8, 0.5))}
      className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
    >
      -
    </button>
    <button
      onClick={resetView}
      className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
    >
      Reset
    </button>
  </div>
)

const ColorPicker: React.FC<{
  hex: string
  setHex: (hex: string) => void
  showColorPicker: boolean
  setShowColorPicker: (show: boolean) => void
}> = ({ hex, setHex, showColorPicker, setShowColorPicker }) => (
  <div className="relative">
    <button
      onClick={() => setShowColorPicker(!showColorPicker)}
      className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div
        className="w-5 h-5 border border-gray-300"
        style={{
          backgroundColor: hex,
          imageRendering: 'pixelated',
        }}
      />
      <span className="text-sm text-gray-600">Color</span>
    </button>

    {showColorPicker && (
      <div className="absolute top-[110%] -left-13 mt-2 z-10 bg-white border border-gray-200 rounded-lg shadow-lg p-3">
        <Block
          color={hex}
          onChange={(color) => {
            setHex(color.hex)
          }}
        />
      </div>
    )}
  </div>
)

const Actions: React.FC<{ canvasRef: React.RefObject<HTMLCanvasElement | null> }> = ({
  canvasRef,
}) => {
  const exportAsImage = (format: 'png' | 'jpeg' = 'png') => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Create a link element and trigger download
    const link = document.createElement('a')
    link.download = `pixel-art-${Date.now()}.${format}`
    link.href = canvas.toDataURL(`image/${format}`)
    link.click()
  }

  const exportAsJSON = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    // Get image data
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height)

    // Create export object
    const exportData = {
      width: canvas.width,
      height: canvas.height,
      imageData: Array.from(imageData.data),
      timestamp: Date.now(),
    }

    // Download as JSON
    const blob = new Blob([JSON.stringify(exportData)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `pixel-art-${Date.now()}.json`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex items-center gap-2 border-l border-gray-300 pl-4 ml-auto">
      <div className="relative group">
        <button className="px-4 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
          Export
        </button>

        {/* Dropdown menu */}
        <div className="absolute top-full w-[140px] mt-1 right-0 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
          <button
            onClick={() => exportAsImage('png')}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
          >
            Export as PNG
          </button>
          <button
            onClick={() => exportAsImage('jpeg')}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Export as JPEG
          </button>
          <button
            onClick={exportAsJSON}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg"
          >
            Export as JSON
          </button>
        </div>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
      >
        Clear
      </button>
    </div>
  )
}
export default Toolbar
