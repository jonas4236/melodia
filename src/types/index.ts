export type ToolType = 'pen' | 'eraser' | 'pan'

export interface CanvasState {
  zoom: number
  panX: number
  panY: number
  pixelSize: number
  showGrid: boolean
}

export interface DrawingState {
  tool: ToolType
  hex: string
  isDrawing: boolean
  isPanning: boolean
}