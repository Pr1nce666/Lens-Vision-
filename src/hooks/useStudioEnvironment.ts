import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { PMREMGenerator } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Generates a studio-style reflection environment entirely on-device (no
 * network fetch of an HDRI). Needed so metallic/glass materials get
 * believable reflections without depending on an external asset CDN, which
 * would otherwise blank the whole canvas if the fetch is blocked or fails.
 */
export function useStudioEnvironment() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const pmrem = new PMREMGenerator(gl)
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture
    return () => {
      envTexture.dispose()
      pmrem.dispose()
      scene.environment = null
    }
  }, [gl, scene])
}
