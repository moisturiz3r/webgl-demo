export function createWinterCandyCanes(THREE, road) {
    const { seededRandom, roadStartZ, roadEndZ, roadPointAt } = road;
    const candyCount = 60;
    const candyPoles = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.12, 0.12, 1.45, 7),
        new THREE.MeshLambertMaterial({ color: 0xf6f1e8 }),
        candyCount
    );
    const candyStripes = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.18, 7),
        new THREE.MeshLambertMaterial({ color: 0xe64049 }),
        candyCount * 3
    );
    const candyHooks = new THREE.InstancedMesh(
        new THREE.TorusGeometry(0.22, 0.085, 6, 12, Math.PI),
        new THREE.MeshLambertMaterial({ color: 0xe64049 }),
        candyCount
    );
    const candyRandom = seededRandom(6721);
    const candyUp = new THREE.Vector3(0, 1, 0);
    const candyRotation = new THREE.Quaternion();
    const candyHookOffset = new THREE.Vector3();
    const matrix = new THREE.Matrix4();
    let candyStripeIndex = 0;
    for (let i = 0; i < candyCount; i++) {
        const positionIndex = (i * 37) % candyCount;
        const side = positionIndex % 2 === 0 ? -1 : 1;
        const z = roadStartZ + positionIndex * ((roadEndZ - roadStartZ) / candyCount);
        const point = roadPointAt(z, side * 8.3);
        candyRotation.setFromAxisAngle(candyUp, candyRandom() * Math.PI * 2);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.73, point.z),
            candyRotation,
            new THREE.Vector3(1, 1, 1)
        );
        candyPoles.setMatrixAt(i, matrix);
        for (const height of [0.42, 0.82, 1.22]) {
            matrix.compose(
                new THREE.Vector3(point.x, point.y + height, point.z),
                candyRotation,
                new THREE.Vector3(1, 1, 1)
            );
            candyStripes.setMatrixAt(candyStripeIndex++, matrix);
        }
        candyHookOffset.set(0.22, 0, 0).applyQuaternion(candyRotation);
        matrix.compose(
            new THREE.Vector3(
                point.x + candyHookOffset.x,
                point.y + 1.48,
                point.z + candyHookOffset.z
            ),
            candyRotation,
            new THREE.Vector3(1, 1, 1)
        );
        candyHooks.setMatrixAt(i, matrix);
    }
    [candyPoles, candyStripes, candyHooks].forEach(mesh => {
        mesh.instanceMatrix.needsUpdate = true;
    });
    return { candyPoles, candyStripes, candyHooks };
}
