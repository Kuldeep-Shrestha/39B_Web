import { useState } from "react";
import Input from "./Input";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative flex flex-col">
      <Input type={visible ? "text" : "password"} className="pr-16" {...props} />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="absolute right-3 top-9 text-sm font-medium text-slate-500 hover:text-slate-700"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
