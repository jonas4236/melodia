import { useState, useRef } from 'react'
import Toolbar from './components/Toolbar'
import PixelCanvas from './components/PixelCanvas'
import StatusBar from './components/StatusBar'
import type { ToolType } from './types'

const App = () => {
  const [tool, setTool] = useState<ToolType>('pen')
  const [hex, setHex] = useState<string>('#000000')
  const [pixelSize, setPixelSize] = useState(8)
  const [showGrid, setShowGrid] = useState(true)
  
  const [zoom, setZoom] = useState(1)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)
  
  // Use useRef for canvas reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const resetView = () => {
    setZoom(1)
    setPanX(0)
    setPanY(0)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toolbar
        tool={tool}
        setTool={setTool}
        hex={hex}
        setHex={setHex}
        pixelSize={pixelSize}
        setPixelSize={setPixelSize}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        zoom={zoom}
        setZoom={setZoom}
        resetView={resetView}
        canvasRef={canvasRef}
      />
      
      <PixelCanvas
        tool={tool}
        hex={hex}
        pixelSize={pixelSize}
        showGrid={showGrid}
        zoom={zoom}
        setZoom={setZoom}
        panX={panX}
        setPanX={setPanX}
        panY={panY}
        setPanY={setPanY}
        canvasRef={canvasRef}
      />
      
      <StatusBar
        tool={tool}
        hex={hex}
        pixelSize={pixelSize}
        zoom={zoom}
      />
    </div>
  )
}

export default App