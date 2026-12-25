const flowerPalettes = [
    [0xffd75a, 0xffbd45, 0xffe98a],
    [0xc69cff, 0xe68ecb, 0x9272ed],
    [0xec665a, 0xf39060, 0xf4bc67],
    [0xf8f2e7, 0x92d8ed, 0xa5cc67]
];

function createFlowerGeometry(THREE, flowerType) {
    if (flowerType === 0) return new THREE.SphereGeometry(0.09, 6, 5);
    if (flowerType === 1) return new THREE.DodecahedronGeometry(0.1, 0);
    if (flowerType === 2) return new THREE.ConeGeometry(0.09, 0.17, 5);
    const ringFlowerGeometry = new THREE.TorusGeometry(0.09, 0.025, 4, 8);
    ringFlowerGeometry.rotateX(Math.PI / 2);
    return ringFlowerGeometry;
}

function createFlowerGeometries(THREE) {
    return flowerPalettes.map((_, flowerType) => createFlowerGeometry(THREE, flowerType));
}

export function createSummerFlower(THREE, flowerType, random) {
    if (!Number.isInteger(flowerType) || flowerType < 0 || flowerType >= flowerPalettes.length) {
        throw new RangeError(`Unknown summer flower type: ${flowerType}`);
    }
    const scale = 0.9 + random() * 0.8;
    const palette = flowerPalettes[flowerType];
    const color = palette[Math.floor(random() * palette.length)];
    const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.025, 0.4, 4),
        new THREE.MeshLambertMaterial({ color: 0x5e9a48 })
    );
    stem.position.y = 0.2 * scale;
    stem.scale.setScalar(scale);
    const head = new THREE.Mesh(
        createFlowerGeometry(THREE, flowerType),
        new THREE.MeshLambertMaterial({ color })
    );
    head.position.y = 0.4 * scale;
    head.scale.setScalar(scale * 1.35);
    const centerScale = flowerType === 3 ? 1.8 : 0.48;
    const center = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 5, 4),
        new THREE.MeshLambertMaterial({ color: 0xffd75a })
    );
    center.position.y = 0.4 * scale;
    center.scale.setScalar(scale * centerScale);
    const flower = new THREE.Group();
    flower.add(stem, head, center);
    return flower;
}

export function createSummerFlowers(THREE, road, summerTreeFootprints, summerBushFootprints, helpers) {
    const {
        seededRandom,
        randomRoadZ,
        roadPointAt
    } = road;
    const { addSummerFootprint, overlapsSummerFootprints } = helpers;
    const flowerCount = 1800;
    const flowerTypeCount = 4;
    const flowersPerType = flowerCount / flowerTypeCount;
    const flowerStemGeometry = new THREE.CylinderGeometry(0.018, 0.025, 0.4, 4);
    const flowerStemMaterial = new THREE.MeshLambertMaterial({ color: 0x5e9a48 });
    const flowerGeometries = createFlowerGeometries(THREE);
    const flowerStems = new THREE.InstancedMesh(
        flowerStemGeometry,
        flowerStemMaterial,
        flowerCount
    );
    const flowerHeads = flowerGeometries.map(geometry => (
        new THREE.InstancedMesh(
            geometry,
            new THREE.MeshLambertMaterial({ color: 0xffffff }),
            flowersPerType
        )
    ));
    const flowerCenters = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.045, 5, 4),
        new THREE.MeshLambertMaterial({ color: 0xffd75a }),
        flowerCount
    );
    const flowerPlacementRandom = seededRandom(5150);
    const summerFlowerFootprints = [];
    const matrix = new THREE.Matrix4();
    const identity = new THREE.Quaternion();
    let pairPreferredZ = 0;
    let pairScale = 1;
    let pairLateralOffset = 0;
    for (let i = 0; i < flowerCount; i++) {
        const flowerPairIndex = Math.floor(i / 2);
        const sideIndex = i % 2;
        const side = sideIndex === 0 ? -1 : 1;
        const betweenTrees = flowerPairIndex % 5 !== 0;
        if (sideIndex === 0) {
            pairPreferredZ = randomRoadZ(flowerPlacementRandom);
            pairScale = 0.9 + flowerPlacementRandom() * 0.8;
            pairLateralOffset = betweenTrees
                ? 8.5 + flowerPlacementRandom() * 16
                : 7.4 + flowerPlacementRandom() * 0.8;
        }
        const scale = pairScale;
        const flowerRadius = 0.22 * scale;
        let point = null;
        for (let attempt = 0; attempt < 128 && point === null; attempt++) {
            const z = attempt === 0
                ? pairPreferredZ
                : randomRoadZ(flowerPlacementRandom);
            const candidate = roadPointAt(z, side * pairLateralOffset);
            if (
                overlapsSummerFootprints(candidate, flowerRadius, summerTreeFootprints)
                || overlapsSummerFootprints(candidate, flowerRadius, summerBushFootprints)
                || overlapsSummerFootprints(candidate, flowerRadius, summerFlowerFootprints)
            ) continue;
            point = candidate;
        }
        if (point === null) throw new Error('Unable to place a roadside flower without overlap');
        addSummerFootprint(summerFlowerFootprints, point, flowerRadius);
        const flowerType = flowerPairIndex % flowerTypeCount;
        const flowerIndex = Math.floor(flowerPairIndex / flowerTypeCount) * 2 + sideIndex;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.2 * scale, point.z),
            identity,
            new THREE.Vector3(scale, scale, scale)
        );
        flowerStems.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.4 * scale, point.z),
            identity,
            new THREE.Vector3(scale * 1.35, scale * 1.35, scale * 1.35)
        );
        flowerHeads[flowerType].setMatrixAt(flowerIndex, matrix);
        const palette = flowerPalettes[flowerType];
        flowerHeads[flowerType].setColorAt(
            flowerIndex,
            new THREE.Color(palette[(i + flowerIndex) % palette.length])
        );
        const flowerCenterScale = flowerType === 3 ? 1.8 : 0.48;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.4 * scale, point.z),
            identity,
            new THREE.Vector3(
                scale * flowerCenterScale,
                scale * flowerCenterScale,
                scale * flowerCenterScale
            )
        );
        flowerCenters.setMatrixAt(i, matrix);
    }

    flowerStems.instanceMatrix.needsUpdate = true;
    flowerHeads.forEach(mesh => {
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
    flowerCenters.instanceMatrix.needsUpdate = true;
    return {
        flowerStems,
        flowerCenters,
        flowerHeads,
        flowerTypeCount
    };
}
