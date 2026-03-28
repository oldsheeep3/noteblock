import { PolySynth, Sequence } from 'tone';
import type Inst from '../enum/inst';
import Mode from '../enum/mode';
import Note from '../enum/note';
import noteMap from '../../util/noteMap';

export type PartSnapshot = {
  type: string;
  notes: Note[];
  isMuted?: boolean;
  mode: Mode;
};

class PartManager {
  private type: string;

  private readonly notes: Note[];

  private snapshot: PartSnapshot;

  private readonly listeners: Set<() => void>;

  private readonly uuid: string;

  private isMuted: boolean;

  private mode: Mode;

  private readonly synth: PolySynth; // 音色変更後程対応予定

  private sequence: Sequence | null = null;

  constructor(type: Inst, notesLength: number) {
    this.type = type;
    this.notes = new Array(notesLength).fill(Note.Rest);
    this.isMuted = false;
    this.mode = Mode.View;
    this.synth = new PolySynth().toDestination();
    this.snapshot = {
      type: this.type,
      notes: this.notes,
      isMuted: this.isMuted,
      mode: this.mode,
    };
    this.listeners = new Set();
    this.uuid = crypto.randomUUID();
  }

  getUUID() {
    return this.uuid;
  }

  private convNotes() {
    return this.notes.flatMap((note) => {
      return noteMap[note];
    });
  }
  setSequence() {
    if (this.sequence) {
      this.sequence.dispose();
    }
    this.sequence = new Sequence(
      (time, note) => {
        if (note) {
          this.synth.triggerAttackRelease(note, '8n', time);
        }
      },
      this.convNotes(),
      '8n',
    ).start(0);
    this.sequence.loop = false;
  }

  changeType(type: Inst) {
    if (this.type === type) {
      return;
    }
    this.type = type;
    this.refreshSnapshot();
    this.emitChange();
  }

  setNote(index: number, note: Note) {
    const l = this.notes.length;
    if (index >= l) {
      throw new Error(`index ${index} is out of bounds for notes length ${l}`);
    }
    if (this.notes[index] === note) {
      this.notes[index] = Note.Rest;
    } else {
      this.notes[index] = note;
    }
    this.refreshSnapshot();
    this.emitChange();
  }

  setNotesLength(length: number) {
    const l = this.notes.length;
    if (l < length) {
      for (let i = l; i < length; i++) {
        this.notes[i] = Note.Rest;
      }
    } else {
      this.notes.splice(length, l - length);
    }
    this.refreshSnapshot();
    this.emitChange();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.refreshSnapshot();
    this.emitChange();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  setMode(mode: Mode) {
    if (this.mode === mode) {
      return;
    }
    this.mode = mode;
    this.refreshSnapshot();
    this.emitChange();
  }

  getSnapshot = (): PartSnapshot => this.snapshot;

  private refreshSnapshot() {
    this.snapshot = {
      type: this.type,
      notes: [...this.notes],
      isMuted: this.isMuted,
      mode: this.mode,
    };
  }

  private emitChange() {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export default PartManager;
