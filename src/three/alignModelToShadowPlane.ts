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
    model.updateWorldMatrix(true, true)

    const bounds = new Box3().setFromObject(model)
    const center = new Vector3()

    bounds.getCenter(center)

    if (centerX) model.position.x -= center.x
    if (centerY) model.position.y -= center.y

    model.updateWorldMatrix(true, true)

    const newBounds = new Box3().setFromObject(model)

    // Place lowest point on z=0
    model.position.z -= newBounds.min.z
    model.position.z += lift

    model.updateWorldMatrix(true, true)
}