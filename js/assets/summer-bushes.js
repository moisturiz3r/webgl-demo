export function createSummerBushes(THREE, road, summerTreeFootprints, helpers) {
    const {
        seededRandom,
        randomRoadZ,
        roadPointAt
    } = road;
    const { addSummerFootprint, overlapsSummerFootprints } = helpers;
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
    const bushColors = summerBushColors;
    const bushLobeOffsets = summerBushLobeOffsetValues.map(
        ([x, y, z]) => new THREE.Vector3(x, y, z)
    );
    const bushLobeFactors = summerBushLobeFactors;
    const summerBushFootprints = [];
    const matrix = new THREE.Matrix4();

    for (let i = 0; i < bushCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const height = 0.3 + bushRandom() * 0.12;
        bushBaseScale.set(
            0.62 + bushRandom() * 0.12,
            height,
            0.62 + bushRandom() * 0.12
        );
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
            matrix.compose(
                new THREE.Vector3(
                    point.x + bushPosition.x,
                    point.y + bushLobeScale.y * 0.78,
                    point.z + bushPosition.z
                ),
                bushQuaternion,
                bushLobeScale
            );
            bushes.setMatrixAt(lobeIndex, matrix);
            bushes.setColorAt(
                lobeIndex,
                new THREE.Color(bushColors[(i + lobe * 2) % bushColors.length])
                    .multiplyScalar(0.9 + bushRandom() * 0.25)
            );
        }
    }

    bushes.instanceMatrix.needsUpdate = true;
    bushes.instanceColor.needsUpdate = true;
    return {
        bushes,
        bushLobesPerBush,
        bushLobeOffsets,
        bushLobeFactors,
        summerBushFootprints
    };
}

export function createSummerBushSample(THREE, random) {
    const bushGeometry = new THREE.DodecahedronGeometry(1, 1);
    const bush = new THREE.InstancedMesh(
        bushGeometry,
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        summerBushLobeFactors.length
    );
    const height = 0.3 + random() * 0.12;
    const baseScale = new THREE.Vector3(
        0.62 + random() * 0.12,
        height,
        0.62 + random() * 0.12
    );
    const quaternion = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        random() * Math.PI
    );
    const matrix = new THREE.Matrix4();
    const lobeScale = new THREE.Vector3();
    const lobePosition = new THREE.Vector3();
    for (let lobe = 0; lobe < summerBushLobeFactors.length; lobe++) {
        lobeScale.set(
            baseScale.x * summerBushLobeFactors[lobe],
            height * (lobe === 0 ? 1 : 0.82),
            baseScale.z * summerBushLobeFactors[lobe]
        );
        lobePosition.set(
            summerBushLobeOffsetValues[lobe][0] * baseScale.x,
            0,
            summerBushLobeOffsetValues[lobe][2] * baseScale.z
        ).applyQuaternion(quaternion);
        matrix.compose(
            new THREE.Vector3(lobePosition.x, lobeScale.y * 0.78, lobePosition.z),
            quaternion,
            lobeScale
        );
        bush.setMatrixAt(lobe, matrix);
        bush.setColorAt(
            lobe,
            new THREE.Color(summerBushColors[lobe * 2 % summerBushColors.length])
                .multiplyScalar(0.9 + random() * 0.25)
        );
    }
    bush.instanceMatrix.needsUpdate = true;
    bush.instanceColor.needsUpdate = true;
    return bush;
}

const summerBushColors = [0x367f2e, 0x4c9137, 0x61a347, 0x78ae4c, 0x8dbb54, 0x397d31];
const summerBushLobeOffsetValues = [
    [0, 0, 0],
    [-0.32, 0, 0],
    [0.32, 0, 0],
    [0, 0, -0.32],
    [0, 0, 0.32]
];
const summerBushLobeFactors = [0.82, 0.62, 0.62, 0.62, 0.62];
