(function(Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Moon Phase extension must be unsandboxed');
  }

  const synodicMonth = 29.53059;

  // Calculate moon illumination using simple trig formula
  function moonData(date = new Date()) {
    const newMoon = new Date(2000, 0, 6, 18, 14); // reference new moon
    const days = (date - newMoon) / 86400000;     // days since reference
    const age = days % synodicMonth;

    const phase = age / synodicMonth;
    const illumination = 0.5 * (1 - Math.cos(2 * Math.PI * phase));

    // Determine textual phase
    let phaseName = '';
    if (age < 1.84566) phaseName = 'New Moon';
    else if (age < 5.53699) phaseName = 'Waxing Crescent';
    else if (age < 9.22831) phaseName = 'First Quarter';
    else if (age < 12.91963) phaseName = 'Waxing Gibbous';
    else if (age < 16.61096) phaseName = 'Full Moon';
    else if (age < 20.30228) phaseName = 'Waning Gibbous';
    else if (age < 23.99360) phaseName = 'Last Quarter';
    else if (age < 27.68493) phaseName = 'Waning Crescent';
    else phaseName = 'New Moon';

    return {
      age: age.toFixed(2),
      illumination: (illumination * 100).toFixed(1),
      phaseName
    };
  }

  class MoonPhaseExtension {
    getInfo() {
      return {
        id: 'moonphase',
        name: 'Moon Phase',
        blocks: [
          {
            opcode: 'getPhase',
            blockType: Scratch.BlockType.REPORTER,
            text: 'moon phase name',
          },
          {
            opcode: 'getAge',
            blockType: Scratch.BlockType.REPORTER,
            text: 'moon age (days)',
          },
          {
            opcode: 'getIllumination',
            blockType: Scratch.BlockType.REPORTER,
            text: 'moon illumination %',
          }
        ]
      };
    }

    getPhase() {
      return moonData().phaseName;
    }

    getAge() {
      return moonData().age;
    }

    getIllumination() {
      return moonData().illumination;
    }
  }

  Scratch.extensions.register(new MoonPhaseExtension());
})(Scratch);
