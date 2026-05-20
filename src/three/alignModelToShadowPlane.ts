import { Box3, Object3D, Vector3 } from 'three'

export function alignModelToShadowPlane(
 model: Object3D,
 {
 lift = 0.001,
 centerX = true,
 centerY = true,
 }: {
 lift?: number
 centerX?: boolean
 centerY?: boolean
 } = {},
) {
 model.updateMatrixWorld(true)

 let bounds = new Box3().setFromObject(model)
 const center = new Vector3()
 bounds.getCenter(center)

 if (centerX) model.position.x -= center.x
 if (centerY) model.position.y -= center.y

 model.updateMatrixWorld(true)
 bounds = new Box3().setFromObject(model)

 // Push model so its nearest face sits on the local z=0 plane
 model.position.z -= bounds.min.z
 model.position.z += lift

 model.updateMatrixWorld(true)
}