// Touch-button layouts per console.
// EmulatorJS already has good built-in layouts for GB/GBC, GBA, NES, SNES, N64,
// DS, Genesis/Sega CD/32X, Master System, Game Gear and Saturn. Consoles listed
// here get a custom layout instead. Add or tweak entries to change the buttons.
//
// input_value numbers (RetroArch "RetroPad"):
//  0 B(bottom)  1 Y(left)  2 Select  3 Start  4 Up  5 Down  6 Left  7 Right
//  8 A(right)   9 X(top)  10 L  11 R  12 L2  13 R2  14 L3  15 R3
//  16-19 left stick (right, left, down, up)   20-23 right stick
// location: "left" | "right" | "center" | "top"; left/right/top are pixel offsets.

const SPEED = [
  { type: 'button', text: 'Fast', id: 'speed_fast', location: 'center', left: -35, top: 50, fontSize: 15, block: true, input_value: 27 },
  { type: 'button', text: 'Slow', id: 'speed_slow', location: 'center', left: 95, top: 50, fontSize: 15, block: true, input_value: 29 },
];

// Arcade (MAME and FBNeo): joystick on the left, 6 buttons in two rows of 3
// like a fight stick (top: 3 / 4 / 5, bottom: 1 / 2 / 6), Coin and Start.
const ARCADE = [
  { type: 'zone', id: 'stick', location: 'left', left: '50%', top: '50%', joystickInput: false, inputValues: [4, 5, 6, 7] },
  { type: 'button', text: '3', id: 'b3', location: 'right', left: 0, top: 0, bold: true, input_value: 1 },
  { type: 'button', text: '4', id: 'b4', location: 'right', left: 45, top: -10, bold: true, input_value: 9 },
  { type: 'button', text: '5', id: 'b5', location: 'right', left: 90, top: -10, bold: true, input_value: 10 },
  { type: 'button', text: '1', id: 'b1', location: 'right', left: 0, top: 55, bold: true, input_value: 0 },
  { type: 'button', text: '2', id: 'b2', location: 'right', left: 45, top: 45, bold: true, input_value: 8 },
  { type: 'button', text: '6', id: 'b6', location: 'right', left: 90, top: 45, bold: true, input_value: 11 },
  { type: 'button', text: 'Coin', id: 'coin', location: 'center', left: -5, fontSize: 15, block: true, input_value: 2 },
  { type: 'button', text: 'Start', id: 'start', location: 'center', left: 60, fontSize: 15, block: true, input_value: 3 },
  ...SPEED,
];

const LAYOUTS = {
  mame: ARCADE,
  arcade: ARCADE,
  // N64: EmulatorJS's own positions (known to work), clearer C-button labels.
  n64: [
    { type: 'button', text: 'B', id: 'b', location: 'right', left: -10, top: 95, input_value: 1, bold: true },
    { type: 'button', text: 'A', id: 'a', location: 'right', left: 40, top: 150, input_value: 0, bold: true },
    { type: 'zone', id: 'stick', location: 'left', left: '50%', top: '100%', joystickInput: true, inputValues: [16, 17, 18, 19] },
    { type: 'zone', id: 'dpad', location: 'left', left: '50%', top: '0%', joystickInput: false, inputValues: [4, 5, 6, 7] },
    { type: 'button', text: 'Start', id: 'start', location: 'center', left: 30, top: -10, fontSize: 15, block: true, input_value: 3 },
    { type: 'button', text: 'L', id: 'l', block: true, location: 'top', left: 10, top: -40, bold: true, input_value: 10 },
    { type: 'button', text: 'R', id: 'r', block: true, location: 'top', right: 10, top: -40, bold: true, input_value: 11 },
    { type: 'button', text: 'Z', id: 'z', block: true, location: 'top', left: 10, bold: true, input_value: 12 },
    { fontSize: 18, type: 'button', text: 'C▲', id: 'cu', joystickInput: true, location: 'right', left: 25, top: -65, input_value: 23 },
    { fontSize: 18, type: 'button', text: 'C▼', id: 'cd', joystickInput: true, location: 'right', left: 25, top: 15, input_value: 22 },
    { fontSize: 18, type: 'button', text: 'C◀', id: 'cl', joystickInput: true, location: 'right', left: -15, top: -25, input_value: 21 },
    { fontSize: 18, type: 'button', text: 'C▶', id: 'cr', joystickInput: true, location: 'right', left: 65, top: -25, input_value: 20 },
    ...SPEED,
  ],
  // PSP: shape buttons, L/R, D-pad (top) and analog nub (bottom) on the left
  psp: [
    { type: 'button', text: '△', id: 'tri', location: 'right', left: 40, bold: true, input_value: 9 },
    { type: 'button', text: '□', id: 'sq', location: 'right', top: 40, bold: true, input_value: 1 },
    { type: 'button', text: '○', id: 'ci', location: 'right', left: 81, top: 40, bold: true, input_value: 8 },
    { type: 'button', text: '✕', id: 'cr', location: 'right', left: 40, top: 80, bold: true, input_value: 0 },
    { type: 'zone', id: 'dpad', location: 'left', left: '50%', top: '0%', joystickInput: false, inputValues: [4, 5, 6, 7] },
    { type: 'zone', id: 'stick', location: 'left', left: '50%', top: '100%', joystickInput: true, inputValues: [16, 17, 18, 19] },
    { type: 'button', text: 'Select', id: 'select', location: 'center', left: -5, fontSize: 15, block: true, input_value: 2 },
    { type: 'button', text: 'Start', id: 'start', location: 'center', left: 60, fontSize: 15, block: true, input_value: 3 },
    { type: 'button', text: 'L', id: 'l', location: 'left', left: 3, top: -100, bold: true, block: true, input_value: 10 },
    { type: 'button', text: 'R', id: 'r', location: 'right', right: 3, top: -100, bold: true, block: true, input_value: 11 },
    ...SPEED,
  ],
  // PlayStation: shape buttons, L1/L2/R1/R2, Select/Start
  psx: [
    { type: 'button', text: '△', id: 'tri', location: 'right', left: 40, bold: true, input_value: 9 },
    { type: 'button', text: '□', id: 'sq', location: 'right', top: 40, bold: true, input_value: 1 },
    { type: 'button', text: '○', id: 'ci', location: 'right', left: 81, top: 40, bold: true, input_value: 8 },
    { type: 'button', text: '✕', id: 'cr', location: 'right', left: 40, top: 80, bold: true, input_value: 0 },
    { type: 'dpad', id: 'dpad', location: 'left', left: '50%', top: '50%', joystickInput: false, inputValues: [4, 5, 6, 7] },
    { type: 'button', text: 'Select', id: 'select', location: 'center', left: -5, fontSize: 15, block: true, input_value: 2 },
    { type: 'button', text: 'Start', id: 'start', location: 'center', left: 60, fontSize: 15, block: true, input_value: 3 },
    { type: 'button', text: 'L1', id: 'l1', location: 'left', left: 3, top: -100, bold: true, block: true, input_value: 10 },
    { type: 'button', text: 'L2', id: 'l2', location: 'left', left: 3, top: -150, bold: true, block: true, input_value: 12 },
    { type: 'button', text: 'R1', id: 'r1', location: 'right', right: 3, top: -100, bold: true, block: true, input_value: 11 },
    { type: 'button', text: 'R2', id: 'r2', location: 'right', right: 3, top: -150, bold: true, block: true, input_value: 13 },
    ...SPEED,
  ],
};
