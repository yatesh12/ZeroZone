export const getAverageColor = (imageUri: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      Image.getSize(
        imageUri,
        (width, height) => {
          const canvas = document.createElement("canvas")
          const context = canvas.getContext("2d")
          const img = new Image()
          img.crossOrigin = "Anonymous"
          img.src = imageUri
  
          img.onload = () => {
            canvas.width = width
            canvas.height = height
            context?.drawImage(img, 0, 0, width, height)
  
            const imageData = context?.getImageData(0, 0, width, height).data
            if (!imageData) {
              reject(new Error("Failed to get image data"))
              return
            }
  
            let r = 0,
              g = 0,
              b = 0
  
            for (let i = 0; i < imageData.length; i += 4) {
              r += imageData[i]
              g += imageData[i + 1]
              b += imageData[i + 2]
            }
  
            const pixelCount = imageData.length / 4
            r = Math.floor(r / pixelCount)
            g = Math.floor(g / pixelCount)
            b = Math.floor(b / pixelCount)
  
            resolve(`rgb(${r}, ${g}, ${b})`)
          }
  
          img.onerror = () => {
            reject(new Error("Failed to load image"))
          }
        },
        (error) => {
          reject(new Error("Failed to get image size"))
        },
      )
    })
  }
  
  