import { MenuItem, Select } from "@mui/material";
import Inst from "../../tone/enum/inst";

interface Props {
  value?: Inst;
  onChange?: (value: Inst) => void;
}

const SelectInst = (props: Props) => {
  const instList = Object.values(Inst);
  const formatInstLabel = (inst: Inst) => inst.replaceAll("_", " ");

  const selectStyle = {
    minWidth: 180,
    height: '2rem',
    color: "var(--text-h)",
    backgroundColor: "var(--accent-bg)",
    borderRadius: "10px",
    ".MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--accent-border)",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--accent)",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--accent)",
      borderWidth: "2px",
    },
    ".MuiSvgIcon-root": {
      color: "var(--text-h)",
    },
  } as const;
    
  return (
    <Select
      labelId="inst-select-label"
      id="inst-select"
      value={props.value}
      onChange={(e) => props.onChange?.(e.target.value as Inst)}
      size="small"
      sx={selectStyle}
    >
      {instList.map((inst) => (
        <MenuItem
          key={inst}
          value={inst}
          sx={{
            textTransform: "capitalize",
            "&.Mui-selected": {
              backgroundColor: "var(--accent-bg)",
              color: "var(--text-h)",
            },
            "&.Mui-selected:hover": {
              backgroundColor: "var(--accent-bg)",
            },
          }}
        >
          {formatInstLabel(inst)}
        </MenuItem>
      ))}
    </Select>
  );
};

export default SelectInst;