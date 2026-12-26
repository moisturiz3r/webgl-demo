import {
    createPineFoliageGenerator,
    createSpruceFoliageGenerator
} from './summer-spruce.js';
import {
    addSummerBroadleafFoliage,
    broadleafTierHeights
} from './summer-pine.js';

const crownTierHeights = [1.55, 2.45, 3.25];
const crownTierWidths = [1.35, 1.05, 0.78];
const crownColors = [0x34652d, 0x3c7132, 0x2e5e29];

export function createSummerTrees(THREE, road) {
    const {
        seededRandom,
        forestTreePosition,
        roadLoopDelta,
        aheadScenerySourceZ
    } = road;
    const random = seededRandom(2026);
    const treeCount = 2280;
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
    const matrix = new THREE.Matrix4();
    const foliageRandom = seededRandom(3044);
    const treeShadeRandom = seededRandom(9982);
    const tierQuaternion = new THREE.Quaternion();
    const tierScale = new THREE.Vector3();
    const generatePineFoliage = createPineFoliageGenerator(
        THREE,
        new THREE.Quaternion(),
        new THREE.Vector3()
    );
    const generateSpruceFoliage = createSpruceFoliageGenerator(
        THREE,
        crownTierHeights,
        crownTierWidths,
        tierQuaternion,
        tierScale
    );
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
    for (let i = 0; i < treeCount; i++) {
        const broadleaf = i % 3 === 0;
        const { point, rowIndex } = forestTreePosition(
            i,
            random,
            summerTreeRows,
            summerTreeRowCounts
        );
        const scale = 0.55 + random() * (summerTreeScaleMax[rowIndex] - 0.55);
        const treeShade = 0.92 + treeShadeRandom() * 0.16;
        const trunkHeightScale = broadleaf ? 1 : 2 / 1.8;
        addSummerFootprint(summerTreeFootprints, point, scale * 2.0);
        matrix.compose(
            new THREE.Vector3(
                point.x,
                point.y + 0.9 * scale * trunkHeightScale,
                point.z
            ),
            new THREE.Quaternion(),
            new THREE.Vector3(scale, scale * trunkHeightScale, scale)
        );
        trunks.setMatrixAt(i, matrix);
        if (!broadleaf) {
            generatePineFoliage(
                crowns,
                matrix,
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
        leafClusterIndex = addSummerBroadleafFoliage(THREE, {
            crowns,
            leafClusters,
            matrix,
            treeIndex: i,
            leafClusterIndex,
            point,
            scale,
            treeShade,
            random,
            treeShadeRandom,
            foliageRandom,
            crownColors,
            tierQuaternion,
            tierScale
        });
    }

    trunks.instanceMatrix.needsUpdate = true;
    crowns.instanceMatrix.needsUpdate = true;
    crowns.instanceColor.needsUpdate = true;
    leafClusters.instanceMatrix.needsUpdate = true;
    leafClusters.instanceColor.needsUpdate = true;

    return {
        trunks,
        crowns,
        leafClusters,
        trunkGeometry,
        crownGeometry,
        crownTierHeights,
        crownTierWidths,
        broadleafTierHeights,
        tierQuaternion,
        tierScale,
        generateSpruceFoliage,
        summerTreeFootprints,
        addSummerFootprint,
        overlapsSummerFootprints
    };
}
