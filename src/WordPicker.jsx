import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { classLabels, meaningKo, parts, searchEntries } from "./engine/catalog.js";

const common = ["khal", "hartes", "hymme", "walaka", "reen", "irs", "shen", "frawr", "hymmnos", "ciel", "revm", "hopb", "memora", "manac", "bautifal", "titilia", "vonn", "yanje", "pitod", "yos", "yorr"];
function rank(entry) {
  if (/^[0-9]+$/.test(entry.word)) return common.length + 1;
  const index = common.indexOf(entry.word);
  return index < 0 ? common.length : index;
}

export default function WordPicker({ onPick }) {
  const [part, setPart] = useState("verb");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(8);
  const entries = searchEntries(query, { scope: "standard", part });
  if (!query.trim()) entries.sort((a, b) => rank(a) - rank(b));
  return <div className="picker">
    <div className="row-between">
      <strong>품사 선택</strong>
      <small>표준계열 · {entries.length}개</small>
    </div>
    <div className="pick-tabs part-grid">
        {parts.map(([key,label]) =>
          <button key={key} aria-pressed={part === key} onClick={() => {
            setPart(key);
            setQuery("");
            setLimit(8);
          }}>{label}</button>)}

    </div>
    <label className="search-field"><Search size={16}/>
      <input type="search" aria-label="기본어휘 검색" placeholder="뜻이나 휴므노스로 찾기" value={query}
        onChange={e => {setQuery(e.target.value); setLimit(8);}}/>
    </label>
    <div className="pick-list">
      {entries.slice(0, limit).map(entry =>
        <button key={entry.id} onClick={() => onPick(entry)}>
          <span><b>{entry.word}</b><small>{(part === "all" || part === "emotion") && classLabels[entry.classId] + " · "}{meaningKo(entry)}</small></span><Plus size={16}/>
        </button>)}
    </div>
    {!entries.length && <p role="status">일치하는 단어가 없어요. 다른 뜻이나 품사를 선택해 보세요.</p>}
    {limit < entries.length && <button className="text-button pick-more" onClick={() => setLimit(limit + 12)}>단어 더 보기</button>}
  </div>;
}
