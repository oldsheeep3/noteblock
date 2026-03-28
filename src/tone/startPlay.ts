import { getTransport, start } from 'tone';
import MasterInstance from './manager/master';

const handleStartPlay = async (bpm?: number) => {
  const { tempo, parts, notes } = MasterInstance.getSnapshot();
  const transport = getTransport();

  transport.stop();
  transport.cancel(0);
  transport.position = 0;
  transport.bpm.value = bpm ? bpm * 4 : tempo * 4;

  parts.forEach((part) => {
    part.setSequence();
  });

  // 8n x notes 分の長さだけ再生して自動停止する
  const totalSeconds = (notes * (60 / transport.bpm.value)) / 2;
  transport.scheduleOnce(() => {
    transport.stop();
    transport.position = 0;
  }, totalSeconds);

  await start();
  transport.start();
};

export default handleStartPlay;
