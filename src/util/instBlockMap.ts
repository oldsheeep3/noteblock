import Inst from '../tone/enum/inst';
import { Synth } from 'tone';

type InstMapChild = {
  mcNote: string;
  mcUnder: string | null;
  tone: Synth;
};

const instMap: Record<Inst, InstMapChild> = {
  [Inst.HARP]: { mcNote: 'harp', mcUnder: null, tone: new Synth() },
  [Inst.BASS]: { mcNote: 'bass', mcUnder: 'oak_log', tone: new Synth() },
  [Inst.BASEDRUM]: { mcNote: 'basedrum', mcUnder: 'stone', tone: new Synth() },
  [Inst.SNARE]: { mcNote: 'snare', mcUnder: 'sand', tone: new Synth() },
  [Inst.HAT]: { mcNote: 'hat', mcUnder: 'glass', tone: new Synth() },
  [Inst.GUITAR]: { mcNote: 'guitar', mcUnder: 'white_wool', tone: new Synth() },
  [Inst.FLUTE]: { mcNote: 'flute', mcUnder: 'clay', tone: new Synth() },
  [Inst.BELL]: { mcNote: 'bell', mcUnder: 'gold_block', tone: new Synth() },
  [Inst.CHIME]: { mcNote: 'chime', mcUnder: 'packed_ice', tone: new Synth() },
  [Inst.XYLOPHONE]: { mcNote: 'xylophone', mcUnder: 'bone_block', tone: new Synth() },
  [Inst.IRON_XYLOPHONE]: { mcNote: 'iron_xylophone', mcUnder: 'iron_block', tone: new Synth() },
  [Inst.COW_BELL]: { mcNote: 'cow_bell', mcUnder: 'soul_sand', tone: new Synth() },
  [Inst.DIDGERIDOO]: { mcNote: 'didgeridoo', mcUnder: 'pumpkin', tone: new Synth() },
  [Inst.BIT]: { mcNote: 'bit', mcUnder: 'emerald_block', tone: new Synth() },
  [Inst.BANJO]: { mcNote: 'banjo', mcUnder: 'hay_block', tone: new Synth() },
  [Inst.PLING]: { mcNote: 'pling', mcUnder: 'glowstone', tone: new Synth() },
  [Inst.TRUMPET]: { mcNote: 'trumpet', mcUnder: 'waxed_copper_block', tone: new Synth() },
  [Inst.TRUMPET_EXPOSED]: {
    mcNote: 'trumpet_exposed',
    mcUnder: 'waxed_exposed_copper_block',
    tone: new Synth(),
  },
  [Inst.TRUMPET_WEATHERED]: {
    mcNote: 'trumpet_weathered',
    mcUnder: 'waxed_weathered_copper_block',
    tone: new Synth(),
  },
  [Inst.TRUMPET_OXIDIZED]: {
    mcNote: 'trumpet_oxidized',
    mcUnder: 'waxed_oxidized_copper_block',
    tone: new Synth(),
  },
};

export default instMap;
