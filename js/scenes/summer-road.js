// Generate Demo 1's forest, roadside plants, flowers, fence, and clouds.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createSpruceFoliageGenerator } from '../shared/spruce-foliage.js';

export function createSummerRoad(THREE, road) {
    const {
        roadGroup, seededRandom, randomRoadZ, roadPointAt, roadLoopDelta,
        forestTreePosition, aheadScenerySourceZ, createRoadsideFence,
        addRoadsideFog, addAheadSceneryCopies, createRoadsideSmileSigns,
        fogToneByScene, sceneBackgroundColors
    } = road;
const random = seededRandom(2026);
const sceneryTreeCount = 2280;
const treeCount = sceneryTreeCount;
const summerTreeRows = [10, 16, 22, 28, 34, 42, 50, 54, 58];
const summerTreeRowCounts = [45, 55, 65, 75, 85, 95, 150, 285, 285];
const summerTreeScaleMax = [1.7, 1.65, 1.55, 1.35, 1.2, 1.1, 1.0, 0.9, 0.8];
const trunkGeometry = new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6);
const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x7a4d31 });
const crownGeometry = new THREE.ConeGeometry(1.15, 2, 7);
const crownMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const leafClusterGeometry = new THREE.DodecahedronGeometry(0.46, 0);
const leafClusterMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const trunks = new THREE.InstancedMesh(trunkGeometry, trunkMaterial, treeCount);
const crowns = new THREE.InstancedMesh(crownGeometry, crownMaterial, treeCount * 3);
const leafClusters = new THREE.InstancedMesh(
    leafClusterGeometry,
    leafClusterMaterial,
    Math.ceil(treeCount / 3) * 3
);
const treeMatrix = new THREE.Matrix4();
const foliageRandom = seededRandom(3044);
const treeShadeRandom = seededRandom(9982);
const crownTierHeights = [1.55, 2.45, 3.25];
const crownTierWidths = [1.35, 1.05, 0.78];
const broadleafTierHeights = [2.05, 2.7, 2.35];
const crownColors = [0x34652d, 0x3c7132, 0x2e5e29];
const leafColors = [0x4f8138, 0x326b2c, 0x5c873e];
const spruceTierQuaternion = new THREE.Quaternion();
const spruceTierScale = new THREE.Vector3();
const generateSpruceFoliage = createSpruceFoliageGenerator(
    THREE,
    crownTierHeights,
    crownTierWidths,
    spruceTierQuaternion,
    spruceTierScale
);
// Retain plant footprints so later Demo 1 placements can avoid collisions.
const summerTreeFootprints = [];
function addSummerFootprint(footprints, point, radius) {
    footprints.push({ x: point.x, z: point.z, radius });
    if (point.z > aheadScenerySourceZ) {
        footprints.push({
            x: point.x - roadLoopDelta.x,
            z: point.z - roadLoopDelta.z,
            radius
        });
    }
}
function overlapsSummerFootprints(point, radius, footprints) {
    return footprints.some(footprint => {
        const dx = point.x - footprint.x;
        const dz = point.z - footprint.z;
        const clearance = radius + footprint.radius;
        return dx * dx + dz * dz < clearance * clearance;
    });
}
let leafClusterIndex = 0;
// Demo 1 forest: generate trunks, shared spruce tiers, and separate broadleaf crowns.
for (let i = 0; i < treeCount; i++) {
    const broadleaf = i % 3 === 0;
    const { point, rowIndex } = forestTreePosition(i, random, summerTreeRows, summerTreeRowCounts);
    const x = point.x;
    const scale = 0.55 + random() * (summerTreeScaleMax[rowIndex] - 0.55);
    const treeShade = 0.92 + treeShadeRandom() * 0.16;
    addSummerFootprint(summerTreeFootprints, point, scale * 2.0);
    treeMatrix.compose(
        new THREE.Vector3(x, point.y + 0.9 * scale, point.z),
        new THREE.Quaternion(),
        new THREE.Vector3(scale, scale, scale)
    );
    trunks.setMatrixAt(i, treeMatrix);
    if (!broadleaf) {
        generateSpruceFoliage(
            crowns,
            treeMatrix,
            i * crownTierHeights.length,
            point,
            scale,
            random,
            crownTierHeights.length,
            (tier, crownIndex) => {
                crowns.setColorAt(
                    crownIndex,
                    new THREE.Color(crownColors[tier]).multiplyScalar(
                        treeShade * (0.97 + treeShadeRandom() * 0.06)
                    )
                );
            }
        );
        continue;
    }
    for (let tier = 0; tier < crownTierHeights.length; tier++) {
        const crownIndex = i * crownTierHeights.length + tier;
        const crownOffset = 0.55;
        const crownX = x + (random() - 0.5) * crownOffset * scale;
        const crownZ = point.z + (random() - 0.5) * crownOffset * scale;
        const crownHeight = broadleafTierHeights[tier] + (random() - 0.5) * 0.28;
        treeMatrix.compose(
            new THREE.Vector3(crownX, point.y + crownHeight * scale, crownZ),
            spruceTierQuaternion,
            spruceTierScale.set(scale * 0.02, 0.02, scale * 0.02)
        );
        crowns.setMatrixAt(crownIndex, treeMatrix);
        crowns.setColorAt(
            crownIndex,
            new THREE.Color(crownColors[tier]).multiplyScalar(
                treeShade * (0.97 + treeShadeRandom() * 0.06)
            )
        );
        const angle = foliageRandom() * Math.PI * 2;
        const radius = (0.16 + foliageRandom() * 0.24) * scale;
        const clusterScale = (1.05 + foliageRandom() * 0.35) * scale;
        treeMatrix.compose(
            new THREE.Vector3(
                crownX + Math.cos(angle) * radius,
                point.y + (crownHeight + (foliageRandom() - 0.5) * 0.35) * scale,
                crownZ + Math.sin(angle) * radius
            ),
            new THREE.Quaternion(),
            new THREE.Vector3(clusterScale, clusterScale, clusterScale)
        );
        leafClusters.setMatrixAt(leafClusterIndex, treeMatrix);
        leafClusters.setColorAt(
            leafClusterIndex,
            new THREE.Color(leafColors[tier]).multiplyScalar(
                treeShade * (0.97 + treeShadeRandom() * 0.06)
            )
        );
        leafClusterIndex++;
    }
}
trunks.instanceMatrix.needsUpdate = true;
crowns.instanceMatrix.needsUpdate = true;
crowns.instanceColor.needsUpdate = true;
leafClusters.instanceMatrix.needsUpdate = true;
leafClusters.instanceColor.needsUpdate = true;
roadGroup.add(trunks, crowns, leafClusters);

const bushCount = 400;
const bushLobesPerBush = 5;
const bushGeometry = new THREE.DodecahedronGeometry(1, 1);
const bushes = new THREE.InstancedMesh(
    bushGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    bushCount * bushLobesPerBush
);
const bushRandom = seededRandom(5572);
const bushQuaternion = new THREE.Quaternion();
const bushBaseScale = new THREE.Vector3();
const bushLobeScale = new THREE.Vector3();
const bushPosition = new THREE.Vector3();
const bushUp = new THREE.Vector3(0, 1, 0);
const bushColors = [0x367f2e, 0x4c9137, 0x61a347, 0x78ae4c, 0x8dbb54, 0x397d31];
const bushLobeOffsets = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.32, 0, 0),
    new THREE.Vector3(0.32, 0, 0),
    new THREE.Vector3(0, 0, -0.32),
    new THREE.Vector3(0, 0, 0.32)
];
const bushLobeFactors = [0.82, 0.62, 0.62, 0.62, 0.62];
const summerBushFootprints = [];
// Demo 1 bushes: reject placements that overlap trees or previously placed bushes.
for (let i = 0; i < bushCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const height = 0.3 + bushRandom() * 0.12;
    bushBaseScale.set(0.62 + bushRandom() * 0.12, height, 0.62 + bushRandom() * 0.12);
    const bushRadius = Math.max(bushBaseScale.x, bushBaseScale.z) * 1.1 + 0.1;
    let point = null;
    for (let attempt = 0; attempt < 96 && point === null; attempt++) {
        const candidate = roadPointAt(
            randomRoadZ(bushRandom),
            side * (11 + bushRandom() * 24)
        );
        if (
            overlapsSummerFootprints(candidate, bushRadius, summerTreeFootprints)
            || overlapsSummerFootprints(candidate, bushRadius, summerBushFootprints)
        ) continue;
        point = candidate;
    }
    if (point === null) throw new Error('Unable to place a summer bush without overlap');
    addSummerFootprint(summerBushFootprints, point, bushRadius);
    bushQuaternion.setFromAxisAngle(bushUp, bushRandom() * Math.PI);
    for (let lobe = 0; lobe < bushLobesPerBush; lobe++) {
        bushLobeScale.set(
            bushBaseScale.x * bushLobeFactors[lobe],
            height * (lobe === 0 ? 1 : 0.82),
            bushBaseScale.z * bushLobeFactors[lobe]
        );
        bushPosition.set(
            bushLobeOffsets[lobe].x * bushBaseScale.x,
            0,
            bushLobeOffsets[lobe].z * bushBaseScale.z
        ).applyQuaternion(bushQuaternion);
        const lobeIndex = i * bushLobesPerBush + lobe;
        treeMatrix.compose(
            new THREE.Vector3(
                point.x + bushPosition.x,
                point.y + bushLobeScale.y * 0.78,
                point.z + bushPosition.z
            ),
            bushQuaternion,
            bushLobeScale
        );
        bushes.setMatrixAt(lobeIndex, treeMatrix);
        bushes.setColorAt(
            lobeIndex,
            new THREE.Color(bushColors[(i + lobe * 2) % bushColors.length])
                .multiplyScalar(0.9 + bushRandom() * 0.25)
        );
    }
}
bushes.instanceMatrix.needsUpdate = true;
bushes.instanceColor.needsUpdate = true;
roadGroup.add(bushes);

// Demo 1 ground details use instanced meshes to keep the dense roadside lightweight.
const detailRandom = seededRandom(8801);
const grassGeometry = new THREE.ConeGeometry(0.09, 0.42, 4);
const grassMaterial = new THREE.MeshLambertMaterial({ color: 0x557a3b });
const grass = new THREE.InstancedMesh(grassGeometry, grassMaterial, 600);
const detailMatrix = new THREE.Matrix4();
const detailQuaternion = new THREE.Quaternion();
// Scatter grass tufts at seeded road-relative positions.
for (let i = 0; i < 600; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = randomRoadZ(detailRandom);
    const point = roadPointAt(z, side * (7.2 + detailRandom() * 28));
    const x = point.x;
    const scale = 0.55 + detailRandom() * 0.8;
    detailMatrix.compose(
        new THREE.Vector3(x, point.y + 0.18 * scale, point.z),
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    grass.setMatrixAt(i, detailMatrix);
}
grass.instanceMatrix.needsUpdate = true;
roadGroup.add(grass);

const flowerCount = 1800;
const flowerTypeCount = 4;
const flowersPerType = flowerCount / flowerTypeCount;
const flowerStemGeometry = new THREE.CylinderGeometry(0.018, 0.025, 0.4, 4);
const flowerStemMaterial = new THREE.MeshLambertMaterial({ color: 0x5e9a48 });
const ringFlowerGeometry = new THREE.TorusGeometry(0.09, 0.025, 4, 8);
ringFlowerGeometry.rotateX(Math.PI / 2);
const flowerGeometries = [
    new THREE.SphereGeometry(0.09, 6, 5),
    new THREE.DodecahedronGeometry(0.1, 0),
    new THREE.ConeGeometry(0.09, 0.17, 5),
    ringFlowerGeometry
];
const flowerPalettes = [
    [0xffd75a, 0xffbd45, 0xffe98a],
    [0xc69cff, 0xe68ecb, 0x9272ed],
    [0xec665a, 0xf39060, 0xf4bc67],
    [0xf8f2e7, 0x92d8ed, 0xa5cc67]
];
const flowerStems = new THREE.InstancedMesh(flowerStemGeometry, flowerStemMaterial, flowerCount);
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
// Place varied flowers between roadside features while avoiding footprint overlaps.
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
        const z = attempt === 0 ? pairPreferredZ : randomRoadZ(flowerPlacementRandom);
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
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + 0.2 * scale, point.z),
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    flowerStems.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + 0.4 * scale, point.z),
        detailQuaternion,
        new THREE.Vector3(scale * 1.35, scale * 1.35, scale * 1.35)
    );
    flowerHeads[flowerType].setMatrixAt(flowerIndex, detailMatrix);
    const palette = flowerPalettes[flowerType];
    flowerHeads[flowerType].setColorAt(
        flowerIndex,
        new THREE.Color(palette[(i + flowerIndex) % palette.length])
    );
    const flowerCenterScale = flowerType === 3 ? 1.8 : 0.48;
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + 0.4 * scale, point.z),
        detailQuaternion,
        new THREE.Vector3(
            scale * flowerCenterScale,
            scale * flowerCenterScale,
            scale * flowerCenterScale
        )
    );
    flowerCenters.setMatrixAt(i, detailMatrix);
}
flowerStems.instanceMatrix.needsUpdate = true;
flowerHeads.forEach(mesh => {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
});
flowerCenters.instanceMatrix.needsUpdate = true;
roadGroup.add(flowerStems, ...flowerHeads, flowerCenters);

const rockGeometry = new THREE.DodecahedronGeometry(0.38, 0);
const rockMaterial = new THREE.MeshLambertMaterial({ color: 0x777b72 });
const rocks = new THREE.InstancedMesh(rockGeometry, rockMaterial, 90);
// Scatter small rocks alongside the road.
for (let i = 0; i < 90; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = randomRoadZ(detailRandom);
    const point = roadPointAt(z, side * (8.2 + detailRandom() * 25));
    const x = point.x;
    const scale = 0.45 + detailRandom() * 1.1;
    detailMatrix.compose(
        new THREE.Vector3(x, point.y + 0.12 * scale, point.z),
        new THREE.Quaternion().setFromEuler(
            new THREE.Euler(detailRandom() * 0.5, detailRandom() * Math.PI, 0)
        ),
        new THREE.Vector3(scale, scale * 0.65, scale)
    );
    rocks.setMatrixAt(i, detailMatrix);
}
rocks.instanceMatrix.needsUpdate = true;
roadGroup.add(rocks);

roadGroup.add(...createRoadsideFence(
    new THREE.MeshLambertMaterial({ color: 0x9a7554 }),
    new THREE.MeshLambertMaterial({ color: 0x8f6b4b })
));

const cloudMaterial = new THREE.MeshLambertMaterial({ color: 0xf5f7f2 });
const mediumCloudCount = 120;
const cloudCount = 180;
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
function createCloudGeometry(puffs) {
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
const clouds = cloudShapes.map(shape => new THREE.InstancedMesh(
    createCloudGeometry(shape),
    cloudMaterial,
    Math.ceil(cloudCount / cloudShapes.length)
));
const extraCloudRandom = seededRandom(6621);
const cloudUp = new THREE.Vector3(0, 1, 0);
// Place clouds with one continuous lateral distribution across the road.
function generateCloud(index, random) {
    const z = randomRoadZ(random);
    const lateralOffset = (random() - 0.6) * 300;
    const cloudPoint = roadPointAt(z, lateralOffset);
    const y = cloudPoint.y + 26 + random() * 12;
    const scale = 0.6 + random() * 2.52;
    const cloudShape = index % clouds.length;
    const cloudIndex = Math.floor(index / clouds.length);
    detailQuaternion.setFromAxisAngle(cloudUp, random() * Math.PI * 2);
    detailMatrix.compose(
        new THREE.Vector3(cloudPoint.x, y, cloudPoint.z),
        detailQuaternion,
        new THREE.Vector3(
            scale * (1.35 + random() * 1.1),
            scale * (0.55 + random() * 0.8),
            scale * (0.75 + random() * 1.05)
        )
    );
    clouds[cloudShape].setMatrixAt(cloudIndex, detailMatrix);
}
for (let i = 0; i < cloudCount; i++) {
    generateCloud(i, i < mediumCloudCount ? detailRandom : extraCloudRandom);
}
clouds.forEach(cloud => {
    cloud.instanceMatrix.needsUpdate = true;
    roadGroup.add(cloud);
});
// Complete Demo 1's outdoor scene with side fog and ahead-loop copies.
addRoadsideFog(roadGroup, 4021, fogToneByScene.road, sceneBackgroundColors.road);
roadGroup.add(...createRoadsideSmileSigns());
addAheadSceneryCopies(roadGroup);

return {
    trunks,
    crowns,
    leafClusters,
    bushes,
    bushLobesPerBush,
    bushLobeOffsets,
    bushLobeFactors,
    flowerStems,
    flowerCenters,
    flowerHeads,
    flowerTypeCount,
    clouds,
    mediumCloudCount,
    cloudCount,
    trunkGeometry,
    crownGeometry,
    crownTierHeights,
    crownTierWidths,
    broadleafTierHeights,
    spruceTierQuaternion,
    spruceTierScale,
    generateSpruceFoliage
};
}
