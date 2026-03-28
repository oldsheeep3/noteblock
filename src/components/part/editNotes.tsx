import { NOTE_BUTTON_GAP } from "../../constant/constant";
import Mode from "../../tone/enum/mode";
import MasterInstance from "../../tone/manager/master";
import type PartManager from "../../tone/manager/partManager";
import EditNote from "./editNote";

interface Props {
  part: PartManager;
  notes: number;
  mode: Mode;
}

const EditNotes = (props: Props) => {
  const snapshot = props.part.getSnapshot();
  const noteArr = snapshot.notes;

  const partStyle: React.CSSProperties = {
  };
  const noteMenuStyle: React.CSSProperties = {
  }
  const gridStyle: React.CSSProperties = {
    display: 'flex',
    gap: NOTE_BUTTON_GAP,
  };

  return (
    <div style={partStyle}>
      <div style={noteMenuStyle}>
        <button
          onClick={() => {
            MasterInstance.setNotes(props.notes + 1);
          }}
        >
          ノート追加
        </button>
        <button
          onClick={() => {
            MasterInstance.setNotes(props.notes - 1);
          }}
          disabled={props.notes <= 0}
        >
          ノート削除
        </button>
      </div>
      <div style={gridStyle}>
        {
          noteArr.map((note, i) => (
            <EditNote key={crypto.randomUUID()} note={note} part={props.part} index={i} mode={props.mode}/>
          ))
        }
      </div>
    </div>
  );
};

export default EditNotes;