/**
 * Controlled single-line text field with focus, caret, and hold-to-delete.
 *
 * The app owns the value; the field owns transient editing state. Register a
 * field every frame with `draw`; route character events through `handleChar`
 * and call `update` from the frame update hook for key-repeat deletion.
 */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface TextFieldOptions {
    placeholder: string;
    font: EfxFont;
    maxLength?: number;
    onChange?: (value: string) => void;
}
export declare class TextInput {
    private fields;
    private deleteHeld;
    private deleteHoldTime;
    private deleteRepeatTime;
    /**
     * Draw and hit-test a field. Returns true when the field was just focused
     * by a press, so the app can reset its scroll position.
     */
    draw(ui: Ui, id: string, r: Rect, value: string, opts: TextFieldOptions): boolean;
    /** Route a decoded character event to the focused field. */
    handleChar(ui: Ui, char: string): boolean;
    /**
     * Poll the delete keys for hold-to-repeat. macOS reports the main Delete key
     * as either backspace or delete depending on the keyboard.
     */
    update(ui: Ui, dt: number): void;
    /** Drop transient deletion state without clearing the value. */
    blur(): void;
    private deleteAtCursor;
    private resetDelete;
}
