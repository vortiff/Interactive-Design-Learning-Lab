/* Full-stop teaching model. Labels use rounded camera values. */
(function (root) {
  'use strict';
  const shutter = ['1/8', '1/15', '1/30', '1/60', '1/125', '1/250', '1/500', '1/1000', '1/2000', '1/4000'];
  const aperture = ['2', '2,8', '4', '5,6', '8', '11', '16'];
  const iso = [100, 200, 400, 800, 1600, 3200, 6400];
  const reference = Object.freeze({shutter: 5, aperture: 2, iso: 2});
  function calculate(state) {
    const time = reference.shutter - state.shutter;
    const lens = reference.aperture - state.aperture;
    const sensitivity = state.iso - reference.iso;
    const stops = time + lens + sensitivity;
    return {time, lens, sensitivity, stops, ratio: 2 ** stops};
  }
  function alternatives(shutterIndex) {
    const time = reference.shutter - shutterIndex;
    const a = reference.aperture + time;
    const i = reference.iso - time;
    return {aperture: a >= 0 && a < aperture.length ? a : null, iso: i >= 0 && i < iso.length ? i : null};
  }
  const api = Object.freeze({shutter, aperture, iso, reference, calculate, alternatives});
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Exposure = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
