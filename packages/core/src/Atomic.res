type unit = int
type scalar = float

type block = {
  id: string,
  ux: unit,
  uy: unit,
  uw: unit,
  uh: unit,
  color: string,
}

let unitSize = 9.0

let toPx = (u: unit, s: scalar) => {
  float_of_int(u) *. unitSize *. s
}

let fromPx = (px: float, s: scalar) => {
  int_of_float(Js.Math.round(px /. (unitSize *. s)))
}

let createBlock = (~id, ~ux, ~uy, ~uw=1, ~uh=1, ~color="#000", ()) => {
  {id, ux, uy, uw, uh, color}
}

let scaleBlock = (b: block, s: scalar) => {
  // Logic for parametric scaling if needed,
  // but usually we scale the rendering, not the units.
  b
}
