export function createSummerRocks(THREE, road, detailRandom) {
    const { randomRoadZ, roadPointAt } = road;
    const rockGeometry = new THREE.DodecahedronGeometry(0.38, 0);
    const rockMaterial = new THREE.MeshLambertMaterial({ color: 0x777b72 });
    const rocks = new THREE.InstancedMesh(rockGeometry, rockMaterial, 90);
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < 90; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const z = randomRoadZ(detailRandom);
        const point = roadPointAt(z, side * (8.2 + detailRandom() * 25));
        const scale = 0.45 + detailRandom() * 1.1;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.12 * scale, point.z),
            new THREE.Quaternion().setFromEuler(
                new THREE.Euler(detailRandom() * 0.5, detailRandom() * Math.PI, 0)
            ),
            new THREE.Vector3(scale, scale * 0.65, scale)
        );
        rocks.setMatrixAt(i, matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
    return rocks;
}

export function createSummerRock(THREE, random) {
    const scale = 0.45 + random() * 1.1;
    const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.38, 0),
        new THREE.MeshLambertMaterial({ color: 0x777b72 })
    );
    rock.position.y = 0.12 * scale;
    rock.rotation.set(random() * 0.5, random() * Math.PI, 0);
    rock.scale.set(scale, scale * 0.65, scale);
    return rock;
}
