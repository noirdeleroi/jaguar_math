import { topicNames, topics, type Topic } from "./topics";
import s from "./battle.module.css";

export function TopicPicker({topic,onChange,disabled}:{topic:Topic;onChange:(next:Topic)=>void;disabled?:boolean}) {
  return <label className={s.picker}>
    <span>Topic</span>
    <select value={topic} disabled={disabled} onChange={e=>onChange(e.target.value as Topic)}>
      {topics.map(key=><option key={key} value={key}>{topicNames[key]}</option>)}
    </select>
    {topic !== "linear" && <small>Pilot</small>}
  </label>;
}
