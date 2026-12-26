export function createSmileyRoadSigns(THREE, road) {
    const {
        roadStraightSpans,
        roadPointAt,
        roadLoopDelta,
        aheadScenerySourceZ
    } = road;
    const signs = [];
    const postGeometry = new THREE.CylinderGeometry(0.06, 0.075, 1.85, 8);
    const frameGeometry = new THREE.RingGeometry(0.62, 0.72, 32);
    const boardGeometry = new THREE.CircleGeometry(0.62, 32);
    const eyeGeometry = new THREE.CircleGeometry(0.065, 12);
    const smileCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.21, 0, 0),
        new THREE.Vector3(-0.15, -0.15, 0),
        new THREE.Vector3(0, -0.22, 0),
        new THREE.Vector3(0.15, -0.15, 0),
        new THREE.Vector3(0.21, 0, 0)
    ]);
    const smileGeometry = new THREE.TubeGeometry(smileCurve, 24, 0.035, 8, false);
    const postMaterial = new THREE.MeshLambertMaterial({ color: 0x7c858a });
    const frameMaterial = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    const boardMaterial = new THREE.MeshLambertMaterial({ color: 0x0757a6 });
    const featureMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
    });

    for (const [straightStart] of roadStraightSpans) {
        const z = straightStart + 8;
        const lateralOffset = 7.4;
        const point = roadPointAt(z, lateralOffset);
        const before = roadPointAt(z - 0.25, lateralOffset);
        const after = roadPointAt(z + 0.25, lateralOffset);
        const sign = new THREE.Group();
        sign.position.copy(point);
        sign.rotation.y = Math.atan2(after.x - before.x, after.z - before.z);

        const post = new THREE.Mesh(postGeometry, postMaterial);
        post.position.set(0, 0.925, -0.06);
        sign.add(post);

        const frame = new THREE.Mesh(frameGeometry, frameMaterial);
        frame.position.set(0, 2.35, 0);
        sign.add(frame);

        const board = new THREE.Mesh(boardGeometry, boardMaterial);
        board.position.set(0, 2.35, 0);
        sign.add(board);

        for (const eyeX of [-0.15, 0.15]) {
            const eye = new THREE.Mesh(eyeGeometry, featureMaterial);
            eye.position.set(eyeX, 2.46, 0);
            sign.add(eye);
        }

        const smile = new THREE.Mesh(smileGeometry, featureMaterial);
        smile.position.set(0, 2.23, 0);
        sign.add(smile);
        signs.push(sign);

        if (sign.position.z > aheadScenerySourceZ) {
            const copy = sign.clone(true);
            copy.position.sub(roadLoopDelta);
            signs.push(copy);
        }
    }
    return signs;
}
