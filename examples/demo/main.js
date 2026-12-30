// Standalone EFX UI kit demo. `npm run build:demo` copies this file to
// demo/main.js together with the compiled kit and fonts.

const {
  C,
  Drag,
  TextInput,
  Ui,
  drawButton,
  drawCheckbox,
  drawChips,
  drawModal,
  drawPill,
  drawPlayIcon,
  drawTabs,
  drawText,
  drawToast,
  iconButton,
  layoutChips,
  lineHeightFor,
  loadFonts,
  rect,
  roundedRect,
  slider,
} = require('efx-ui');

const ui = new Ui();
const input = new TextInput();
const drag = new Drag();

let fonts = null;
let tab = 'controls';
let chip = 'all';
let query = '';
let checked = true;
let value = 0.35;
let modalOpen = false;
let toastMessage = '';
let toastUntil = 0;
let dragX = 0;
let dragY = 0;

efx.keyboard.onChar((event) => input.handleChar(ui, event.char));
efx.keyboard.onDown((event) => {
  if (event.key === 'escape') {
    if (modalOpen) modalOpen = false;
    else ui.focus(null);
  } else if (event.key === 'enter' && ui.focusId) {
    ui.focus(null);
  }
});

function logicalSize() {
  const dpi = efx.window.dpiScale > 0 ? efx.window.dpiScale : 1;
  return [
    Math.max(320, Math.round((efx.window.width || 1024) / dpi)),
    Math.max(240, Math.round((efx.window.height || 600) / dpi)),
  ];
}

function update(dt) {
  input.update(ui, dt);
}

function render() {
  const [w, h] = logicalSize();
  efx.graphics.setCamera2D({ frame: [w, h] });
  ui.beginFrame();
  ui.setBaseInputEnabled(!modalOpen);
  if (!fonts) fonts = loadFonts();

  efx.graphics.setClearColor(C.bg);
  efx.graphics.drawRect(0, 0, w, h, { color: C.bg });

  const cardW = Math.min(560, w - 32);
  const cardH = Math.min(430, h - 32);
  const card = rect((w - cardW) / 2, (h - cardH) / 2, cardW, cardH);
  roundedRect(card, 16, C.panel, C.lineStrong, 1);

  drawText('EFX UI Kit', fonts.title, card.x + 24, card.y + 20, { color: C.text });
  drawText('Immediate-mode widgets for EFX', fonts.tiny, card.x + 24, card.y + 50, {
    color: C.muted,
  });

  const tabs = drawTabs(
    ui,
    rect(card.x + 24, card.y + 78, card.w - 48, 42),
    [
      { id: 'controls', label: 'Controls' },
      { id: 'modal', label: 'Overlay' },
    ],
    tab,
    fonts.small,
    (id) => {
      tab = id;
      if (id === 'modal') {
        modalOpen = true;
        ui.focus(null);
        input.blur();
      }
    },
  );
  tab = tabs;

  if (!modalOpen) {
    const bodyX = card.x + 24;
    let y = card.y + 136;
    const innerW = card.w - 48;

    const textFocused = input.draw(ui, 'demo-search', rect(bodyX, y, innerW, 44), query, {
      placeholder: 'Type here...',
      font: fonts.body,
      maxLength: 48,
      onChange: (next) => {
        query = next;
      },
    });
    if (textFocused) ui.focus('demo-search');
    y += 58;

    const chips = layoutChips(
      [
        { key: 'all', label: 'All 97' },
        { key: 'city', label: 'City 37' },
        { key: 'fantasy', label: 'Fantasy 60' },
      ],
      bodyX,
      y,
      innerW,
      fonts.tiny,
    );
    drawChips(ui, chips.items, chip, fonts.tiny, (key) => {
      chip = key;
    });
    y += chips.height + 18;

    const scrub = slider(ui, 'demo-slider', rect(bodyX, y, innerW - 90, 4), value);
    value = scrub.value;
    drawPill(rect(bodyX + innerW - 78, y - 12, 78, 28), `${Math.round(value * 100)}%`, fonts.tiny);
    y += 30;

    if (drawCheckbox(ui, 'demo-check', rect(bodyX, y, 140, 32), checked, 'Enabled', fonts.small)) {
      checked = !checked;
    }
    if (
      drawButton(ui, 'demo-reset', rect(bodyX + 160, y, 90, 32), 'Reset', {
        font: fonts.small,
        radius: 6,
      })
    ) {
      value = 0.35;
      checked = true;
      query = '';
      toastMessage = 'Reset';
      toastUntil = efx.time.now + 2;
    }
    iconButton(ui, 'demo-icon', rect(bodyX + 264, y, 32, 32), {
      font: fonts.body,
      style: { fill: C.card, stroke: C.line, radius: 7 },
      color: C.muted,
      hoverColor: C.text,
      draw: drawPlayIcon,
    });
    y += 48;

    const dragArea = rect(bodyX, y, innerW, 44);
    roundedRect(dragArea, 8, C.panelDeep, C.line, 1);
    drawText('Drag me', fonts.small, dragArea.x + 12, dragArea.y + 10, { color: C.muted });
    const d = drag.update(ui, 'demo-drag', dragArea);
    dragX = Math.max(-40, Math.min(40, dragX + d.dx));
    dragY = Math.max(-14, Math.min(14, dragY + d.dy));
    efx.graphics.drawCircle(
      dragArea.x + dragArea.w / 2 + dragX,
      dragArea.y + dragArea.h / 2 + dragY,
      8,
      { color: C.accent, segments: 24 },
    );
  }

  drawToast({
    message: toastMessage,
    error: false,
    until: toastUntil,
    now: efx.time.now,
    font: fonts.small,
    screenWidth: w,
    top: 0,
  });

  if (modalOpen) {
    ui.beginLayer('modal', { blocking: true, interactive: true });
    const close = drawModal(ui, { x: 0, y: 0, w, h }, {
      id: 'demo-modal',
      title: 'Overlay layer',
      titleFont: fonts.big,
      closeFont: fonts.body,
      body: (panel) => {
        drawText(
          'This modal owns input while lower widgets are blocked.',
          fonts.small,
          panel.x + 22,
          panel.y + 60,
          { color: C.muted, width: panel.w - 44, lineHeight: lineHeightFor(22) },
        );
      },
    });
    ui.endLayer();
    if (close) modalOpen = false;
  }

  ui.endFrame();
}

efx.log('EFX UI kit demo ready.');
module.exports = { update, render };
