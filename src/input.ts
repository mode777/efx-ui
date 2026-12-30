/** Frame input snapshot consumed by the UI context. */

export interface InputSnapshot {
  mx: number;
  my: number;
  pressed: boolean;
  released: boolean;
  down: boolean;
  wheelY: number;
  time: number;
}

/** Read the current frame input from EFX. */
export function snapshotInput(): InputSnapshot {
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
