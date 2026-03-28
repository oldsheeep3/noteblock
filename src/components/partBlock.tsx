import type PartManager from "../tone/manager/partManager";
import usePartStore from "../tone/manager/usePartStore";
import SelectInst from "./part/selectType";
import MasterInstance from "../tone/manager/master";
import Inst from "../tone/enum/inst";
import EditNotes from "./part/editNotes";
import Mode from "../tone/enum/mode";
import { NOTE_BUTTON_GAP, PART_MENU_WIDTH } from "../constant/constant";

interface Props {
  part: PartManager;
  index: number;
  notes: number;
}

const Part = (props: Props) => {
  const snapshot = usePartStore(props.part);
  const type = snapshot.type as Inst;
  
  const partStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: '0.5rem',
  };
  const noteMenuStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: NOTE_BUTTON_GAP,
    marginBottom: '0.5rem',
    width: PART_MENU_WIDTH,
  };
  return (
    <li>
      <div style={partStyle}>
        <div style={noteMenuStyle}>
          <p>
            #{props.index + 1} type: {type} / notes: {snapshot.notes.length}
          </p>
          <SelectInst
            value={type}
            onChange={(value) => {
              props.part.changeType(value);
            }}
          />
          <button
            onClick={() => {
              MasterInstance.deletePart(props.index);
            }}
          >
            part削除
          </button>
          <button
            onClick={() => {
              props.part.toggleMute();
            }}
          >
            {snapshot.isMuted ? "ミュート解除" : "ミュート"}
          </button>
          
          <button
            onClick={() => {
              props.part.setMode(snapshot.mode === Mode.Edit ? Mode.View : Mode.Edit);
            }}
          >
            {snapshot.mode === Mode.Edit ? "Viewモード" : "Editモード"}
          </button>
        </div>
        <EditNotes part={props.part} notes={props.notes} mode={snapshot.mode} />
      </div>
    </li>
  );
};

export default Part;