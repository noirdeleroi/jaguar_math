import { useState } from "react";
import styles from "./grapher.module.css";

const main = ["x","y","7","8","9","÷","x²","aᵇ","4","5","6","×","(",")","1","2","3","−","π","=","0",".",",","+","√","|a|","←","→","⌫","↵"];
const extra = ["sin","cos","tan","sin⁻¹","cos⁻¹","tan⁻¹","ln","log","e","min","max","abs","<",">","≤","≥","{","}","a","b","m","f(x)","g(x)","h(x)","mean","median","←","→","⌫","↵"];
const scientific = ["sin","cos","tan","ln","log","π","x²","aᵇ","7","8","9","÷","(",")","4","5","6","×","√","|a|","1","2","3","−","ans","e","0",".",",","+","sin⁻¹","cos⁻¹","tan⁻¹","←","⌫","↵"];
const keys: Record<string,string> = { "x²":"^2", "aᵇ":"^", "÷":"/", "×":"*", "−":"-", "√":"sqrt()", "|a|":"abs()", "sin⁻¹":"asin()", "cos⁻¹":"acos()", "tan⁻¹":"atan()" };

export default function MathKeypad({ science, press }: { science: boolean; press: (key:string) => void }) {
  const [more, setMore] = useState(false);
  const [hidden, setHidden] = useState(false);
  return <div className={styles.keypad} aria-label="Math keypad" onMouseDown={event => event.preventDefault()}>
    {!science && <div className={styles.keypadTools}>
      <button type="button" aria-pressed={more} onClick={() => { setMore(!more); setHidden(false); }}>{more ? "123  Basic" : "ƒx  Functions"}</button>
      <button type="button" aria-expanded={!hidden} onClick={() => setHidden(!hidden)}>{hidden ? "Show keypad" : "Hide keypad"}</button>
    </div>}
    {(!hidden || science) && <div className={styles.keys}>
      {(science ? scientific : more ? extra : main).map(label => <button type="button" key={label}
        title={label === "↵" ? "Enter" : label === "⌫" ? "Backspace" : label}
        className={label === "↵" ? styles.enter : /^[\d.]$/.test(label) ? styles.number : ""}
        onClick={() => press(keys[label] ?? (/^[a-z]{2,}$/.test(label) && label !== "ans" ? label+"()" : label))}>{label}</button>)}
    </div>}
  </div>;
}
