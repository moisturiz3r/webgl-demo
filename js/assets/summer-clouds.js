import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const cloudShapes = [
    [
        [-1.1, 0, 0, 0.8, 0.72, 0.85],
        [0, 0.18, 0, 1.15, 1, 1],
        [1.05, -0.02, 0.05, 0.82, 0.75, 0.9]
    ],
    [
        [-1.35, -0.08, 0, 0.72, 0.68, 0.8],
        [-0.48, 0.25, 0, 0.92, 1.05, 0.92],
        [0.55, 0, 0.02, 1.08, 0.78, 1],
        [1.42, -0.1, 0, 0.65, 0.62, 0.76]
    ],
    [
        [-0.82, 0, 0, 0.83, 0.82, 0.85],
        [0, 0.46, 0, 0.9, 1.18, 0.9],
        [0.82, 0.04, 0.04, 0.8, 0.8, 0.84],
        [0.02, -0.12, 0.72, 0.7, 0.64, 0.74]
    ]
];

function createCloudGeometry(THREE, puffs) {
    const puffGeometries = puffs.map(([x, y, z, scaleX, scaleY, scaleZ]) => {
        const geometry = new THREE.SphereGeometry(1, 8, 5);
        geometry.scale(scaleX, scaleY, scaleZ);
        geometry.translate(x, y, z);
        return geometry;
    });
    const geometry = mergeGeometries(puffGeometries);
    puffGeometries.forEach(puffGeometry => puffGeometry.dispose());
    if (geometry === null) throw new Error('Unable to build a cloud shape');
    return geometry;
}

export function createSummerCloud(THREE, shapeIndex, scale = 1) {
    if (!Number.isInteger(shapeIndex) || shapeIndex < 0 || shapeIndex >= cloudShapes.length) {
        throw new RangeError(`Unknown summer cloud shape: ${shapeIndex}`);
    }
    const cloud = new THREE.Mesh(
        createCloudGeometry(THREE, cloudShapes[shapeIndex]),
        new THREE.MeshLambertMaterial({ color: 0xf5f7f2 })
    );
    cloud.scale.setScalar(scale);
    return cloud;
}

export function createSummerClouds(THREE, road, detailRandom) {
    const { seededRandom, randomRoadZ, roadPointAt } = road;
    const cloudMaterial = new THREE.MeshLambertMaterial({ color: 0xf5f7f2 });
    const mediumCloudCount = 120;
    const cloudCount = 180;
    const clouds = cloudShapes.map(shape => new THREE.InstancedMesh(
        createCloudGeometry(THREE, shape),
        cloudMaterial,
        Math.ceil(cloudCount / cloudShapes.length)
    ));
    const extraCloudRandom = seededRandom(6621);
    const cloudUp = new THREE.Vector3(0, 1, 0);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    function generateCloud(index, random) {
        const z = randomRoadZ(random);
        const lateralOffset = (random() - 0.6) * 300;
        const cloudPoint = roadPointAt(z, lateralOffset);
        const y = cloudPoint.y + 26 + random() * 12;
        const scale = 0.6 + random() * 2.52;
        const cloudShape = index % clouds.length;
        const cloudIndex = Math.floor(index / clouds.length);
        quaternion.setFromAxisAngle(cloudUp, random() * Math.PI * 2);
        matrix.compose(
            new THREE.Vector3(cloudPoint.x, y, cloudPoint.z),
            quaternion,
            new THREE.Vector3(
                scale * (1.35 + random() * 1.1),
                scale * (0.55 + random() * 0.8),
                scale * (0.75 + random() * 1.05)
            )
        );
        clouds[cloudShape].setMatrixAt(cloudIndex, matrix);
    }
    for (let i = 0; i < cloudCount; i++) {
        generateCloud(i, i < mediumCloudCount ? detailRandom : extraCloudRandom);
    }
    clouds.forEach(cloud => {
        cloud.instanceMatrix.needsUpdate = true;
    });
    return { clouds, mediumCloudCount, cloudCount };
}
