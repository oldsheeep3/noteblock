import Inst from "../../tone/enum/inst";

interface Props {
  value?: Inst;
  onChange?: (value: Inst) => void;
}

const SelectInst = (props: Props) => {
  const instList = Object.values(Inst);

  return (
    <select
      value={props.value}
      onChange={(e) => props.onChange?.(e.target.value as Inst)}
    >
      {instList.map((inst) => (
        <option key={inst} value={inst}>
          {inst}
        </option>
      ))}
    </select>
  );
};

export default SelectInst;