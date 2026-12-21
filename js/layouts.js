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

const LAYOUTS = {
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
