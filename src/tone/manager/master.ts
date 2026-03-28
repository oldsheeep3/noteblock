import type PartManager from './partManager';

export type MasterSnapshot = {
  tempo: number;
  parts: PartManager[];
  notes: number;
};

class Master {
  private tempo: number;

  private readonly parts: PartManager[];

  private snapshot: MasterSnapshot;

  private readonly listeners: Set<() => void>;

  private readonly unsubscribeMap: WeakMap<PartManager, () => void>;

  private notes: number;

  constructor() {
    this.parts = [];
    this.tempo = 120;
    this.notes = 2;
    this.snapshot = {
      tempo: this.tempo,
      parts: this.parts,
      notes: this.notes,
    };
    this.listeners = new Set();
    this.unsubscribeMap = new WeakMap();
  }

  setTempo(tempo: number) {
    if (this.tempo === tempo) {
      return;
    }
    this.tempo = tempo;
    this.refreshSnapshot();
    this.emitChange();
  }

  getTempo() {
    return this.tempo;
  }

  setNotes(notes: number) {
    if (this.notes === notes) {
      return;
    }
    if (notes < 0) {
      throw new Error('notes must be at least 0');
    }
    this.parts.forEach((part) => {
      part.setNotesLength(notes);
    });
    this.notes = notes;
    this.refreshSnapshot();
    this.emitChange();
  }

  addPart(part: PartManager) {
    this.parts.push(part);
    const unsubscribe = part.subscribe(() => {
      this.emitChange();
    });
    this.unsubscribeMap.set(part, unsubscribe);
    this.refreshSnapshot();
    this.emitChange();
  }

  getParts() {
    return this.parts;
  }

  deletePart(index: number) {
    const [targetPart] = this.parts.splice(index, 1);
    if (targetPart) {
      const unsubscribe = this.unsubscribeMap.get(targetPart);
      if (unsubscribe) {
        unsubscribe();
        this.unsubscribeMap.delete(targetPart);
      }
      this.refreshSnapshot();
      this.emitChange();
    }
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): MasterSnapshot => this.snapshot;

  private refreshSnapshot() {
    this.snapshot = {
      tempo: this.tempo,
      parts: [...this.parts],
      notes: this.notes,
    };
  }

  private emitChange() {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

const MasterInstance = new Master();
export default MasterInstance;
