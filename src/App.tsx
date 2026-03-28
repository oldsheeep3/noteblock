import './App.css';
import MasterInstance from "./tone/manager/master";
import PartManager from "./tone/manager/partManager";
import useMasterStore from "./tone/manager/useMasterStore";
import Inst from "./tone/enum/inst";
import Part from './components/partBlock';
import handleStartPlay from './tone/startPlay';

function App() {
  const { tempo, parts, notes } = useMasterStore();

  return (
    <main>
      <h1>Tone Manager</h1>
      <p>tempo: {tempo}</p>
      <p>notes: {notes}</p>


      <button
        onClick={() => {
          MasterInstance.setTempo(tempo + 5);
        }}
      >
        tempo +5
      </button>

      <button
        onClick={() => {
          MasterInstance.addPart(new PartManager(Inst.HARP, notes));
        }}
      >
        part追加
      </button>

      <button
        onClick={() => {
          if (parts.length > 0) {
            MasterInstance.deletePart(parts.length - 1);
          }
        }}
      >
        末尾part削除
      </button>

      <button
        onClick={() => {
          handleStartPlay(tempo);
        }}
      >
        Play
      </button>
      <ul>
        {parts.map((part, index) => (
          <Part key={part.getUUID()} notes={notes} part={part} index={index}/>
        ))}
      </ul>
    </main>
  );
}

export default App;
