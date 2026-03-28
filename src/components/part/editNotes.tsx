import { MusicNote, Add, Remove } from '@mui/icons-material';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { NOTE_BUTTON_GAP } from '../../constant/constant';
import Mode from '../../tone/enum/mode';
import MasterInstance from '../../tone/manager/master';
import type PartManager from '../../tone/manager/partManager';
import EditNote from './editNote';

interface Props {
  part: PartManager;
  notes: number;
  mode: Mode;
}

const EditNotes = (props: Props) => {
  const snapshot = props.part.getSnapshot();
  const noteArr = snapshot.notes;

  const iconButtonStyle = {
    width: '3rem',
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
    '&.Mui-disabled': {
      opacity: 0.45,
    },
  } as const;

  const partStyle = {
    display: 'flex',
    gap: '0.5rem',
  } as const;
  const noteMenuStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: NOTE_BUTTON_GAP,
  } as const;
  const gridStyle = {
    display: 'flex',
    gap: NOTE_BUTTON_GAP,
  } as const;

  return (
    <Box sx={partStyle}>
      <Box sx={noteMenuStyle}>
        <IconButton
          sx={iconButtonStyle}
          aria-label="ノート数を増やす"
          onClick={() => {
            MasterInstance.setNotes(props.notes + 1);
          }}
        >
          <MusicNote fontSize="small" />
          <Add fontSize="small" />
        </IconButton>
        <IconButton
          sx={iconButtonStyle}
          aria-label="ノート数を減らす"
          onClick={() => {
            MasterInstance.setNotes(props.notes - 1);
          }}
          disabled={props.notes <= 0}
        >
          <MusicNote fontSize="small" />
          <Remove fontSize="small" />
        </IconButton>
      </Box>
      <Box sx={gridStyle}>
        {noteArr.map((note, i) => (
          <EditNote
            key={crypto.randomUUID()}
            note={note}
            part={props.part}
            index={i}
            mode={props.mode}
          />
        ))}
      </Box>
    </Box>
  );
};

export default EditNotes;
