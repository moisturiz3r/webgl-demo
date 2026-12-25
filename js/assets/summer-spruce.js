import { createTieredFoliageGenerator } from '../shared/spruce-foliage.js';

const pineTierHeights = [1.55, 2.45, 3.25];
const pineTierWidths = [1.35, 1.05, 0.78];
const pineTierColors = [0x34652d, 0x3c7132, 0x2e5e29];

export function createPineFoliageGenerator(
    THREE,
    tierQuaternion,
    tierScale
) {
    return createTieredFoliageGenerator(
        THREE,
        pineTierHeights,
        pineTierWidths,
        tierQuaternion,
        tierScale
    );
}

export function createPineTree(THREE, random) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6),
        new THREE.MeshLambertMaterial({ color: 0x7a4d31 })
    );
    trunk.position.y = 0.9;
    tree.add(trunk);

    const crowns = new THREE.InstancedMesh(
        new THREE.ConeGeometry(1.15, 2, 7),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        pineTierHeights.length
    );
    const matrix = new THREE.Matrix4();
    const tierQuaternion = new THREE.Quaternion();
    const tierScale = new THREE.Vector3();
    const generatePineFoliage = createPineFoliageGenerator(
        THREE,
        tierQuaternion,
        tierScale
    );
    generatePineFoliage(
        crowns,
        matrix,
        0,
        new THREE.Vector3(0, 0, 0),
        1,
        random,
        pineTierHeights.length,
        (tier, crownIndex) => {
            crowns.setColorAt(crownIndex, new THREE.Color(pineTierColors[tier]));
        }
    );
    crowns.instanceMatrix.needsUpdate = true;
    if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
    tree.add(crowns);
    return tree;
}
