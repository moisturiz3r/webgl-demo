// Build instanced gift boxes, lids, ribbons, and bows from scene-specific placements.
export function createGiftBoxes(THREE, gifts) {
    const palette = [0xd92f45, 0x16865a, 0x7650b5, 0xe9a528];
    const count = gifts.length;
    const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
    const boxes = new THREE.InstancedMesh(
        boxGeometry,
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        count
    );
    const lids = new THREE.InstancedMesh(
        boxGeometry,
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        count
    );
    const ribbonX = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.16, 1, 1),
        new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
        count
    );
    const ribbonZ = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 1, 0.16),
        new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
        count
    );
    const bows = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.16, 6, 5),
        new THREE.MeshLambertMaterial({ color: 0xffe6a0 }),
        count
    );
    const matrix = new THREE.Matrix4();

    gifts.forEach(({ point, size, rotation }, index) => {
        const height = size * 0.76;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + height / 2, point.z),
            rotation,
            new THREE.Vector3(size, height, size)
        );
        boxes.setMatrixAt(index, matrix);
        const color = new THREE.Color(palette[index % palette.length]);
        boxes.setColorAt(index, color);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + height + size * 0.1, point.z),
            rotation,
            new THREE.Vector3(size * 1.12, size * 0.2, size * 1.12)
        );
        lids.setMatrixAt(index, matrix);
        lids.setColorAt(index, color.clone().multiplyScalar(1.18));
        const ribbonHeight = height + size * 0.2;
        const ribbonExtra = size * 0.01;
        const ribbonCenterY = point.y + ribbonHeight / 2 + ribbonExtra / 2;
        matrix.compose(
            new THREE.Vector3(point.x, ribbonCenterY, point.z),
            rotation,
            new THREE.Vector3(size, ribbonHeight + ribbonExtra, size * 1.14)
        );
        ribbonX.setMatrixAt(index, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, ribbonCenterY, point.z),
            rotation,
            new THREE.Vector3(size * 1.14, ribbonHeight + ribbonExtra, size)
        );
        ribbonZ.setMatrixAt(index, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + height + size * 0.22, point.z),
            rotation,
            new THREE.Vector3(size, size, size)
        );
        bows.setMatrixAt(index, matrix);
    });

    const meshes = [boxes, lids, ribbonX, ribbonZ, bows];
    meshes.forEach(mesh => {
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
    return { boxes, lids, ribbonX, ribbonZ, bows, meshes };
}
