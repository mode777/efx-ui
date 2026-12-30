"use strict";
/** Frame input snapshot consumed by the UI context. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.snapshotInput = snapshotInput;
/** Read the current frame input from EFX. */
function snapshotInput() {
    return {
        mx: efx.mouse.x,
        my: efx.mouse.y,
        pressed: efx.mouse.isPressed('left'),
        released: efx.mouse.isReleased('left'),
        down: efx.mouse.isDown('left'),
        wheelY: efx.mouse.wheel[1],
        time: efx.time.now,
    };
}
