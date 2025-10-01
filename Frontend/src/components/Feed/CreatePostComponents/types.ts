export interface Filter {
    name: string
    style: any
  }
  
  export interface TextOverlay {
    id: string
    text: string
    position: { x: number; y: number }
    rotation: number
    scale: number
    color?: string
    fontSize?: number
    fontFamily?: string
  }
  
  