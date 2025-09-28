import { useRef, useState } from 'react'
import { useCanvasDrawing } from '../hooks/useCanvasDrawing'
import type { ToolType } from '../types'

interface PixelCanvasProps {
  tool: ToolType
  hex: string
  pixelSize: number
  showGrid: boolean
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  panX: number
  setPanX: React.Dispatch<React.SetStateAction<number>>
  panY: number
  setPanY: React.Dispatch<React.SetStateAction<number>>
  canvasRef: React.RefObject<HTMLCanvasElement | null> // Change from onCanvasRef to canvasRef
}

const PixelCanvas: React.FC<PixelCanvasProps> = ({
  tool,
  hex,
  pixelSize,
  showGrid,
  zoom,
  setZoom,
  panX,
  setPanX,
  panY,
  setPanY,
  canvasRef // Use the ref from props
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPanning, setIsPanning] = useState(false)
  const [lastPanPoint, setLastPanPoint] = useState({ x: 0, y: 0 })

  const CANVAS_WIDTH = 1000
  const CANVAS_HEIGHT = 1000

  const {
    handleMouseDown: onMouseDown,
    handleMouseMove: onMouseMove,
    handleMouseUp: onMouseUp
  } = useCanvasDrawing({
    canvasRef, // Use the ref from props
    tool,
    hex,
    pixelSize,
    showGrid,
    zoom,
    panX,
    panY,
    CANVAS_WIDTH,
    CANVAS_HEIGHT
  })

  const getScreenCoordinates = (e: React.MouseEvent) => {
    const container = containerRef.current
    if (!container) return { x: 0, y: 0 }
    
    const rect = container.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool === 'pan') {
      setIsPanning(true)
      const coords = getScreenCoordinates(e)
      setLastPanPoint(coords)
      return
    }
    onMouseDown(e)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isPanning && tool === 'pan') {
      const coords = getScreenCoordinates(e)
      const deltaX = coords.x - lastPanPoint.x
      const deltaY = coords.y - lastPanPoint.y
      
      setPanX(prev => prev + deltaX)
      setPanY(prev => prev + deltaY)
      setLastPanPoint(coords)
      return
    }
    onMouseMove(e)
  }

  const handleMouseUp = () => {
    setIsPanning(false)
    onMouseUp()
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    
    const coords = getScreenCoordinates(e)
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1
    const newZoom = Math.min(Math.max(zoom * zoomFactor, 0.5), 20)

    // Zoom towards mouse position
    const zoomRatio = newZoom / zoom
    setPanX(prev => coords.x - (coords.x - prev) * zoomRatio)
    setPanY(prev => coords.y - (coords.y - prev) * zoomRatio)
    
    setZoom(newZoom)
  }

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-hidden bg-gray-600 relative"
      style={{ height: 'calc(100vh - 120px)' }}
    >
      <canvas
        ref={canvasRef} // Use the ref from props
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className="bg-white shadow-lg absolute top-0 left-0"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: '0 0',
          cursor: tool === 'pan' ? 'grab' : 'crosshair',
          imageRendering: 'pixelated'
        }}
      />
    </div>
  )
}

export default PixelCanvas