import type PartManager from '../tone/manager/partManager';
import usePartStore from '../tone/manager/usePartStore';
import SelectInst from './part/selectType';
import MasterInstance from '../tone/manager/master';
import Inst from '../tone/enum/inst';
import EditNotes from './part/editNotes';
import Mode from '../tone/enum/mode';
import { NOTE_BUTTON_GAP, PART_MENU_WIDTH } from '../constant/constant';
import { DeleteForever, Edit, Preview, VolumeOff, VolumeUp } from '@mui/icons-material';
import { Box, IconButton } from '@mui/material';

interface Props {
  part: PartManager;
  index: number;
  notes: number;
}

const Part = (props: Props) => {
  const snapshot = usePartStore(props.part);
  const type = snapshot.type as Inst;

  const iconButtonStyle = {
    width: '2rem',
    height: '2rem',
    color: 'var(--text-h)',
    backgroundColor: 'var(--accent-bg)',
    border: '1px solid var(--accent-border)',
    borderRadius: '10px',
    '&:hover': {
      backgroundColor: 'var(--accent-bg)',
      borderColor: 'var(--accent)',
      filter: 'brightness(1.06)',
    },
  } as const;

  const partStyle = {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: '0.5rem',
  } as const;
  const noteMenuStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: NOTE_BUTTON_GAP,
    marginBottom: '0.5rem',
    width: PART_MENU_WIDTH,
  } as const;
  const actionStyle = {
    display: 'flex',
    gap: NOTE_BUTTON_GAP,
  } as const;
  return (
    <li>
      <Box sx={partStyle}>
        <Box sx={noteMenuStyle}>
          <SelectInst
            value={type}
            onChange={(value) => {
              props.part.changeType(value);
            }}
          />
          <Box sx={actionStyle}>
            <IconButton
              sx={iconButtonStyle}
              aria-label="パートを削除"
              onClick={() => {
                MasterInstance.deletePart(props.index);
              }}
            >
              <DeleteForever fontSize="small" />
            </IconButton>
            <IconButton
              sx={iconButtonStyle}
              aria-label={snapshot.isMuted ? 'ミュート解除' : 'ミュート'}
              onClick={() => {
                props.part.toggleMute();
              }}
            >
              {snapshot.isMuted ? <VolumeOff fontSize="small" /> : <VolumeUp fontSize="small" />}
            </IconButton>
            <IconButton
              sx={iconButtonStyle}
              aria-label={snapshot.mode === Mode.Edit ? 'プレビュー表示' : '編集表示'}
              onClick={() => {
                props.part.setMode(snapshot.mode === Mode.Edit ? Mode.View : Mode.Edit);
              }}
            >
              {snapshot.mode === Mode.Edit ? (
                <Edit fontSize="small" />
              ) : (
                <Preview fontSize="small" />
              )}
            </IconButton>
          </Box>
        </Box>
        <EditNotes part={props.part} notes={props.notes} mode={snapshot.mode} />
      </Box>
    </li>
  );
};

export default Part;
