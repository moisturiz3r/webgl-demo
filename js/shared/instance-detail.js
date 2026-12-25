export function createDetailInstanceCountSetter(meshes) {
    const instanceStates = new WeakMap();
    for (const mesh of meshes) {
        const copiedSourceIndices = mesh.userData.aheadCopySourceIndices ?? [];
        const sourceCount = mesh.count - copiedSourceIndices.length;
        if (!Number.isSafeInteger(sourceCount) || sourceCount < 0) {
            throw new RangeError('Invalid source instance count');
        }
        if (copiedSourceIndices.some(index => (
            !Number.isSafeInteger(index) || index < 0 || index >= sourceCount
        ))) {
            throw new RangeError('Invalid copied instance source index');
        }
        const hasCopies = copiedSourceIndices.length > 0;
        instanceStates.set(mesh, {
            sourceCount,
            copiedSourceIndices: copiedSourceIndices.slice(),
            matrices: hasCopies ? mesh.instanceMatrix.array.slice() : null,
            colors: hasCopies ? mesh.instanceColor?.array.slice() ?? null : null
        });
    }

    return function setDetailInstanceCount(mesh, sourceCount) {
        const state = instanceStates.get(mesh);
        if (state === undefined) {
            throw new TypeError('Mesh is not registered for detail instance counts');
        }
        if (
            !Number.isSafeInteger(sourceCount)
            || sourceCount < 0
            || sourceCount > state.sourceCount
        ) {
            throw new RangeError(`Invalid source instance count: ${sourceCount}`);
        }

        if (state.copiedSourceIndices.length === 0) {
            mesh.count = sourceCount;
            return;
        }

        const matrices = mesh.instanceMatrix.array;
        matrices.set(state.matrices);
        const colors = state.colors === null ? null : mesh.instanceColor?.array;
        if (state.colors !== null) {
            if (colors === undefined) throw new TypeError('Instance colors changed after initialization');
            colors.set(state.colors);
        }

        let visibleCopies = 0;
        for (let copyIndex = 0; copyIndex < state.copiedSourceIndices.length; copyIndex++) {
            if (state.copiedSourceIndices[copyIndex] >= sourceCount) continue;
            const originalOffset = (state.sourceCount + copyIndex) * 16;
            const targetOffset = (sourceCount + visibleCopies) * 16;
            matrices.set(state.matrices.subarray(originalOffset, originalOffset + 16), targetOffset);
            if (colors !== null && state.colors !== null) {
                const originalColorOffset = (state.sourceCount + copyIndex) * 3;
                const targetColorOffset = (sourceCount + visibleCopies) * 3;
                colors.set(
                    state.colors.subarray(originalColorOffset, originalColorOffset + 3),
                    targetColorOffset
                );
            }
            visibleCopies++;
        }

        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor !== null && state.colors !== null) {
            mesh.instanceColor.needsUpdate = true;
        }
        mesh.count = sourceCount + visibleCopies;
    };
}
