import type PartManager from "../../tone/manager/partManager";
import Note from "../../tone/enum/note";
import noteMap from "../../util/noteMap";
import Mode from "../../tone/enum/mode";
import { NOTE_BUTTON_SIZE, NOTE_BUTTON_GAP, NOTE_UNSELECT_COLOR, NOTE_SELECT_COLOR } from "../../constant/constant";

interface Props {
  part: PartManager;
  index: number;
  note: Note;
  mode: Mode;
}

const EditNote = (props: Props) => {
  const noteList = Object.values(Note).filter(
    (value): value is Note => typeof value === "number" && value >= 0,
  );

  const divStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${noteList.length}, ${NOTE_BUTTON_SIZE}px)`,
    gap: NOTE_BUTTON_GAP,
    width: 'fit-content',
  };
  const buttonStyle = (note: Note): React.CSSProperties => ({
    backgroundColor: props.note === note && note !== Note.Rest ? NOTE_SELECT_COLOR : NOTE_UNSELECT_COLOR,
    height: NOTE_BUTTON_SIZE,
    width: NOTE_BUTTON_SIZE,
    cursor: 'pointer',
    textAlign: 'center',
  });
  switch (props.mode) {
    case Mode.Edit:
      return (
        <div style={divStyle}>
          {noteList.map((note) => (
            <button
              key={`${props.index}-${noteMap[note]}`}
              onClick={() => props.part.setNote(props.index, note)}
              style={buttonStyle(note)}
            >
              {noteMap[note]}
            </button>
          ))}
        </div>
      );
    case Mode.View:
      return (
        <div style={divStyle}>
          <button
            style={buttonStyle(props.note)}
          >
            {noteMap[props.note]}
          </button>
        </div>
      );
    default:
      return null;
  }
};

export default EditNote;