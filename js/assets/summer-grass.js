export function createSummerGrass(THREE, road, detailRandom) {
    const { randomRoadZ, roadPointAt } = road;
    const grassGeometry = new THREE.ConeGeometry(0.09, 0.42, 4);
    const grassMaterial = new THREE.MeshLambertMaterial({ color: 0x557a3b });
    const grass = new THREE.InstancedMesh(grassGeometry, grassMaterial, 600);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    for (let i = 0; i < 600; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const z = randomRoadZ(detailRandom);
        const point = roadPointAt(z, side * (7.2 + detailRandom() * 28));
        const scale = 0.55 + detailRandom() * 0.8;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.18 * scale, point.z),
            quaternion,
            new THREE.Vector3(scale, scale, scale)
        );
        grass.setMatrixAt(i, matrix);
    }
    grass.instanceMatrix.needsUpdate = true;
    return grass;
}

export function createSummerGrassTuft(THREE, scale = 1) {
    const grass = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.42, 4),
        new THREE.MeshLambertMaterial({ color: 0x557a3b })
    );
    grass.scale.setScalar(scale);
    grass.position.y = 0.18 * scale;
    return grass;
}
