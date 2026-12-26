export function createWinterSnowmen(THREE, road) {
    const { random, randomRoadZ, roadPointAt } = road;
    const snowmanCount = 60;
    const snowmen = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.55, 8, 6),
        new THREE.MeshLambertMaterial({ color: 0xf7fbff }),
        snowmanCount
    );
    const snowmanHeads = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.37, 8, 6),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        snowmanCount
    );
    const snowmanNoses = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.1, 0.38, 5),
        new THREE.MeshLambertMaterial({ color: 0xff9148 }),
        snowmanCount
    );
    const snowmanEyes = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.055, 5, 4),
        new THREE.MeshLambertMaterial({ color: 0x263244 }),
        snowmanCount * 2
    );
    const snowmanScarves = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.48, 0.53, 0.16, 8),
        new THREE.MeshLambertMaterial({ color: 0xd94452 }),
        snowmanCount
    );
    const matrix = new THREE.Matrix4();
    const identity = new THREE.Quaternion();
    const snowmanUp = new THREE.Vector3(0, 1, 0);
    const snowmanForward = new THREE.Vector3();
    const snowmanRight = new THREE.Vector3();
    const snowmanFacing = new THREE.Quaternion();
    let eyeIndex = 0;
    for (let i = 0; i < snowmanCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const faceYaw = -side * Math.PI / 4;
        snowmanForward.set(Math.sin(faceYaw), 0, Math.cos(faceYaw));
        snowmanRight.set(Math.cos(faceYaw), 0, -Math.sin(faceYaw));
        const z = randomRoadZ(random);
        const point = roadPointAt(z, side * (10 + random() * 16));
        const size = 0.8 + random() * 0.45;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.52 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmen.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 1.25 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmanHeads.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.9 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmanScarves.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(
                point.x + snowmanForward.x * 0.32 * size,
                point.y + 1.26 * size,
                point.z + snowmanForward.z * 0.32 * size
            ),
            snowmanFacing.setFromUnitVectors(snowmanUp, snowmanForward),
            new THREE.Vector3(size, size, size)
        );
        snowmanNoses.setMatrixAt(i, matrix);
        for (const eyeOffset of [-0.12, 0.12]) {
            matrix.compose(
                new THREE.Vector3(
                    point.x + (snowmanForward.x * 0.29 + snowmanRight.x * eyeOffset) * size,
                    point.y + 1.36 * size,
                    point.z + (snowmanForward.z * 0.29 + snowmanRight.z * eyeOffset) * size
                ),
                identity,
                new THREE.Vector3(size, size, size)
            );
            snowmanEyes.setMatrixAt(eyeIndex++, matrix);
        }
    }
    const meshes = [snowmen, snowmanHeads, snowmanNoses, snowmanEyes, snowmanScarves];
    meshes.forEach(mesh => {
        mesh.instanceMatrix.needsUpdate = true;
    });
    return { snowmen, snowmanHeads, snowmanNoses, snowmanEyes, snowmanScarves, meshes };
}
