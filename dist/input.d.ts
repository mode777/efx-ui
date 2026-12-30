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
export declare function snapshotInput(): InputSnapshot;
