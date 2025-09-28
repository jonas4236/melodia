import { useEffect, useState, type RefObject } from 'react'
import type { ToolType } from '../types'

interface UseCanvasDrawingProps {
  canvasRef: RefObject<HTMLCanvasElement | null>
  tool: ToolType
  hex: string
  pixelSize: number
  showGrid: boolean
  zoom: number
  panX: number
  panY: number
  CANVAS_WIDTH: number
  CANVAS_HEIGHT: number
}

export const useCanvasDrawing = ({
  canvasRef,
  tool,
  hex,
  pixelSize,
  showGrid,
  zoom,
  panX,
  panY,
  CANVAS_WIDTH,
  CANVAS_HEIGHT
}: UseCanvasDrawingProps) => {
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return
    
    context.imageSmoothingEnabled = false
    context.fillStyle = hex
    
    if (showGrid) {
      drawGrid(context, pixelSize, CANVAS_WIDTH, CANVAS_HEIGHT)
    }
  }, [hex, showGrid, pixelSize, CANVAS_WIDTH, CANVAS_HEIGHT])

  const drawGrid = (
    context: CanvasRenderingContext2D, 
    pixelSize: number, 
    width: number, 
    height: number
  ) => {
    context.save()
    context.strokeStyle = '#ddd'
    context.lineWidth = 0.5
    context.globalAlpha = 0.3

    for (let x = 0; x <= width; x += pixelSize) {
      context.beginPath()
      context.moveTo(x, 0)
      context.lineTo(x, height)
      context.stroke()
    }

    for (let y = 0; y <= height; y += pixelSize) {
      context.beginPath()
      context.moveTo(0, y)
      context.lineTo(width, y)
      context.stroke()
    }

    context.restore()
  }

  const snapToGrid = (x: number, y: number) => {
    const gridX = Math.floor(x / pixelSize) * pixelSize
    const gridY = Math.floor(y / pixelSize) * pixelSize
    return { x: gridX, y: gridY }
  }

  // Convert screen coordinates to canvas coordinates
  const screenToCanvasCoordinates = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    // Get the canvas container
    const container = canvas.parentElement
    if (!container) return { x: 0, y: 0 }

    // Get container bounds
    const containerRect = container.getBoundingClientRect()
    
    // Screen coordinates relative to container
    const screenX = clientX - containerRect.left
    const screenY = clientY - containerRect.top
    
    // Convert to canvas coordinates
    const canvasX = (screenX - panX) / zoom
    const canvasY = (screenY - panY) / zoom
    
    // Clamp to canvas bounds and snap to grid
    const clampedX = Math.max(0, Math.min(canvasX, CANVAS_WIDTH))
    const clampedY = Math.max(0, Math.min(canvasY, CANVAS_HEIGHT))
    
    return snapToGrid(clampedX, clampedY)
  }

  const drawPixel = (x: number, y: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    // Make sure coordinates are within canvas bounds
    if (x < 0 || y < 0 || x >= CANVAS_WIDTH || y >= CANVAS_HEIGHT) {
      return
    }

    if (tool === 'eraser') {
      context.clearRect(x, y, pixelSize, pixelSize)
    } else {
      context.fillStyle = hex
      context.fillRect(x, y, pixelSize, pixelSize)
    }

    // Redraw grid for this pixel if grid is enabled
    if (showGrid) {
      context.save()
      context.strokeStyle = '#ddd'
      context.lineWidth = 0.5
      context.globalAlpha = 0.3
      context.strokeRect(x, y, pixelSize, pixelSize)
      context.restore()
    }
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = screenToCanvasCoordinates(e.clientX, e.clientY)
    setIsDrawing(true)
    drawPixel(coords.x, coords.y)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || tool === 'pan') return
    const coords = screenToCanvasCoordinates(e.clientX, e.clientY)
    drawPixel(coords.x, coords.y)
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
  }

  return {
    isDrawing,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp
  }
}