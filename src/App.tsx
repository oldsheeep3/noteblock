import './App.css';
import MasterInstance from './tone/manager/master';
import PartManager from './tone/manager/partManager';
import useMasterStore from './tone/manager/useMasterStore';
import Inst from './tone/enum/inst';
import Part from './components/partBlock';
import handleStartPlay from './tone/startPlay';
import { Add, Piano, PlayArrow, Speed } from '@mui/icons-material';
import { IconButton } from '@mui/material';

function App() {
  const { tempo, parts, notes } = useMasterStore();

  const playButtonStyle = {
    width: '2rem',
    height: '2rem',
    color: 'var(--text-h)',
    backgroundColor: 'var(--accent-bg)',
    border: '1px solid var(--accent-border)',
    borderRadius: '10px',
    '&:hover': {
      backgroundColor: 'var(--accent-bg)',
      borderColor: 'var(--accent)',
      filter: 'brightness(1.08)',
    },
  } as const;
  const partButtonStyle = {
    width: '3rem',
    height: '2rem',
    color: 'var(--text-h)',
    backgroundColor: 'var(--accent-bg)',
    border: '1px solid var(--accent-border)',
    borderRadius: '10px',
    '&:hover': {
      backgroundColor: 'var(--accent-bg)',
      borderColor: 'var(--accent)',
      filter: 'brightness(1.08)',
    },
  } as const;
  return (
    <main>
      <h1>Tone Manager</h1>
      <p>
        <Speed fontSize="small" /> {tempo}
      </p>
      <p>notes: {notes}</p>

      <IconButton
        sx={partButtonStyle}
        aria-label="part追加"
        onClick={() => {
          MasterInstance.addPart(new PartManager(Inst.HARP, notes));
        }}
      >
        <Piano fontSize="small" />
        <Add fontSize="small" />
      </IconButton>

      <IconButton
        sx={playButtonStyle}
        aria-label="再生"
        onClick={() => {
          handleStartPlay(tempo);
        }}
      >
        <PlayArrow fontSize="small" />
      </IconButton>
      <ul>
        {parts.map((part, index) => (
          <Part key={part.getUUID()} notes={notes} part={part} index={index} />
        ))}
      </ul>
    </main>
  );
}

export default App;
