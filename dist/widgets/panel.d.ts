/**
 * Shared library-panel scaffold: background, heading/meta/action, search,
 * chips, optional options row, and the list region.
 */
import { Rect } from '../rect';
import { DrawButtonOptions } from './button';
import { ChipItem } from './chips';
import { TextInput } from './text-field';
import { Ui } from '../context';
export interface PanelAction {
    id: string;
    label: string;
    font: EfxFont;
    width?: number;
    height?: number;
    kind?: DrawButtonOptions['kind'];
    radius?: number;
    padding?: number;
    onClick: () => void;
}
export interface PanelSearch {
    id: string;
    value: string;
    placeholder: string;
    font: EfxFont;
    maxLength?: number;
    onChange: (value: string) => void;
}
export interface PanelChips {
    items: ChipItem[];
    selected: string;
    font: EfxFont;
    onChange: (key: string) => void;
}
export interface PanelOptions {
    height: number;
    gapBefore?: number;
    gapAfter?: number;
    draw: (r: Rect) => void;
}
export interface PanelConfig {
    title: string;
    meta: string;
    titleFont: EfxFont;
    metaFont: EfxFont;
    search: PanelSearch;
    chips: PanelChips;
    action?: PanelAction;
    options?: PanelOptions;
    textInput: TextInput;
    pad?: number;
}
export interface PanelResult {
    listRect: Rect;
    searchFocused: boolean;
    chipsHeight: number;
}
export declare function drawPanel(ui: Ui, panel: Rect, cfg: PanelConfig): PanelResult;
