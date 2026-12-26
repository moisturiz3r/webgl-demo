import { createPineTree as createSummerSpruceTree } from '../assets/summer-spruce.js';
import { createSummerBroadleafTree as createSummerPineTree } from '../assets/summer-pine.js';
import { createSummerBushSample } from '../assets/summer-bushes.js';
import { createSummerCloud } from '../assets/summer-clouds.js';
import { createSummerFlower } from '../assets/summer-flowers.js';
import { createSummerGrassTuft } from '../assets/summer-grass.js';
import { createSummerRock } from '../assets/summer-rocks.js';

function createAssetLabel(THREE, filename, variant) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    if (context === null) throw new Error('Unable to create asset gallery labels');
    context.fillStyle = 'rgba(10, 15, 20, 0.88)';
    context.fillRect(4, 4, canvas.width - 8, canvas.height - 8);
    context.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    context.lineWidth = 4;
    context.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
    context.fillStyle = '#ffffff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = 'bold 28px monospace';
    context.fillText(filename, canvas.width / 2, variant ? 43 : 64, canvas.width - 32);
    if (variant) {
        context.font = '20px monospace';
        context.fillText(variant, canvas.width / 2, 88, canvas.width - 32);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const label = new THREE.Sprite(new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
        depthWrite: false
    }));
    label.scale.set(5.8, 1.45, 1);
    label.renderOrder = 10;
    return label;
}

export function createDemoOneAssetGallery(THREE, scene, seededRandom) {
    const group = new THREE.Group();
    const assets = [
        {
            filename: 'summer-spruce.js',
            labelHeight: 6.5,
            create: () => createSummerSpruceTree(THREE, seededRandom(6101))
        },
        {
            filename: 'summer-pine.js',
            labelHeight: 6.5,
            create: () => createSummerPineTree(THREE, seededRandom(6102))
        },
        {
            filename: 'summer-bushes.js',
            labelHeight: 1.8,
            create: () => createSummerBushSample(THREE, seededRandom(6103))
        },
        {
            filename: 'summer-grass.js',
            labelHeight: 1.5,
            create: () => createSummerGrassTuft(THREE, 1)
        },
        ...['Sphere', 'Dodecahedron', 'Cone', 'Ring'].map((shape, flowerType) => ({
            filename: 'summer-flowers.js',
            variant: shape,
            labelHeight: 2.5,
            create: () => createSummerFlower(
                THREE,
                flowerType,
                seededRandom(6110 + flowerType)
            )
        })),
        {
            filename: 'summer-rocks.js',
            labelHeight: 1.8,
            create: () => createSummerRock(THREE, seededRandom(6120))
        },
        ...[0, 1, 2].map(shapeIndex => ({
            filename: 'summer-clouds.js',
            variant: `Shape ${shapeIndex + 1}`,
            labelHeight: 3.5,
            create: () => createSummerCloud(THREE, shapeIndex, 0.85)
        }))
    ];

    const columns = Math.ceil(assets.length / 2);
    const columnSpacing = 6.2;
    const topRowOffset = 2;
    const bottomRowOffset = -6.5;
    const displayDepth = 8;
    const cameraSlope = 0.08;
    const galleryHeight = 34;
    const galleryWidth = (columns - 1) * columnSpacing + 6;
    const ringCenterY = galleryHeight / 2 + displayDepth * cameraSlope;
    const ringCenterZ = displayDepth;
    const rowUp = new THREE.Vector3(0, 1, -cameraSlope).normalize();

    assets.forEach((asset, index) => {
        const row = Math.floor(index / columns);
        const column = index % columns;
        const x = (column - (columns - 1) / 2) * columnSpacing;
        const rowOffset = row === 0 ? topRowOffset : bottomRowOffset;
        const y = ringCenterY + rowOffset * rowUp.y;
        const z = ringCenterZ + rowOffset * rowUp.z;
        const sample = asset.create();
        sample.position.set(x, y, z);
        group.add(sample);
        const label = createAssetLabel(THREE, asset.filename, asset.variant);
        label.position.set(x, y + asset.labelHeight, z);
        group.add(label);
    });

    group.visible = false;
    scene.add(group);
    return { group, galleryWidth, galleryHeight };
}
