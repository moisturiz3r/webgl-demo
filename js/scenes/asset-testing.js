import { createPineTree } from '../assets/pine-foliage.js';
import { createPineTree as createSummerSpruceTree } from '../assets/summer-spruce.js';
import { createSummerBroadleafTree } from '../assets/summer-broadleaf.js';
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
            filename: 'pine-foliage.js',
            create: () => createPineTree(THREE, seededRandom(6101))
        },
        {
            filename: 'summer-spruce.js',
            create: () => createSummerSpruceTree(THREE, seededRandom(6101))
        },
        {
            filename: 'summer-broadleaf.js',
            create: () => createSummerBroadleafTree(THREE, seededRandom(6102))
        },
        {
            filename: 'summer-pine.js',
            create: () => createSummerPineTree(THREE, seededRandom(6102))
        },
        {
            filename: 'summer-bushes.js',
            create: () => createSummerBushSample(THREE, seededRandom(6103))
        },
        {
            filename: 'summer-grass.js',
            create: () => createSummerGrassTuft(THREE, 1)
        },
        ...['Sphere', 'Dodecahedron', 'Cone', 'Ring'].map((shape, flowerType) => ({
            filename: 'summer-flowers.js',
            variant: shape,
            create: () => createSummerFlower(
                THREE,
                flowerType,
                seededRandom(6110 + flowerType)
            )
        })),
        {
            filename: 'summer-rocks.js',
            create: () => createSummerRock(THREE, seededRandom(6120))
        },
        ...[0, 1, 2].map(shapeIndex => ({
            filename: 'summer-clouds.js',
            variant: `Shape ${shapeIndex + 1}`,
            create: () => createSummerCloud(THREE, shapeIndex, 0.85)
        }))
    ];

    const spacing = 6.5;
    const labelHeight = 8.2;
    const galleryWidth = (assets.length - 1) * spacing + 5.8;
    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(galleryWidth + 20, 120),
        new THREE.MeshLambertMaterial({ color: 0xc8d7dc })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    group.add(ground);

    assets.forEach((asset, index) => {
        const x = (index - (assets.length - 1) / 2) * spacing;
        const sample = asset.create();
        sample.position.x = x;
        group.add(sample);
        const label = createAssetLabel(THREE, asset.filename, asset.variant);
        label.position.set(x, labelHeight, 0);
        group.add(label);
    });

    group.visible = false;
    scene.add(group);
    return { group, galleryWidth, galleryHeight: labelHeight + 1.45 };
}
