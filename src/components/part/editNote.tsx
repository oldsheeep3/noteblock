import { Box, Button } from '@mui/material';
import type PartManager from '../../tone/manager/partManager';
import Note from '../../tone/enum/note';
import noteMap from '../../util/noteMap';
import Mode from '../../tone/enum/mode';
import {
  NOTE_BUTTON_SIZE,
  NOTE_BUTTON_GAP,
  NOTE_UNSELECT_COLOR,
  NOTE_SELECT_COLOR,
} from '../../constant/constant';

interface Props {
  part: PartManager;
  index: number;
  note: Note;
  mode: Mode;
}

const EditNote = (props: Props) => {
  const noteList = Object.values(Note).filter(
    (value): value is Note => typeof value === 'number' && value >= 0,
  );

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${noteList.length}, ${NOTE_BUTTON_SIZE}px)`,
    gap: NOTE_BUTTON_GAP,
    width: 'fit-content',
  };
  const buttonStyle = (note: Note) =>
    ({
      backgroundColor:
        props.note === note && note !== Note.Rest ? NOTE_SELECT_COLOR : NOTE_UNSELECT_COLOR,
      height: NOTE_BUTTON_SIZE,
      minWidth: NOTE_BUTTON_SIZE,
      width: NOTE_BUTTON_SIZE,
      p: 0,
      lineHeight: 1,
      border: '1px solid var(--accent-border)',
      borderRadius: '8px',
      color: 'var(--text-h)',
      textTransform: 'none',
      '&:hover': {
        backgroundColor:
          props.note === note && note !== Note.Rest ? NOTE_SELECT_COLOR : NOTE_UNSELECT_COLOR,
        borderColor: 'var(--accent)',
        filter: 'brightness(1.05)',
      },
    } as const);
  switch (props.mode) {
    case Mode.Edit:
      return (
        <Box style={gridStyle}>
          {noteList.map((note) => (
            <Button
              key={`${props.index}-${noteMap[note]}`}
              onClick={() => props.part.setNote(props.index, note)}
              sx={buttonStyle(note)}
            >
              {noteMap[note]}
            </Button>
          ))}
        </Box>
      );
    case Mode.View:
      return (
        <Box style={gridStyle}>
          <Button sx={buttonStyle(props.note)} disableRipple>
            {noteMap[props.note]}
          </Button>
        </Box>
      );
    default:
      return null;
  }
};

export default EditNote;
