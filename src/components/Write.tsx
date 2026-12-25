"use client";
import { useId, useState } from "react";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import { useKept, useTyped } from "@/lib/kept";
import Icon, { Arrow } from "./Icon";
type T = { title: string; name: string; about: string; text: string; hint: string; send: string; topics: string[]; message: string; hello: string; helloName: string };
/** The message writes itself while you answer, and leaves by WhatsApp. */
export default function Write({ t }: { t: T }) {
  const [name, setName] = useKept("name", ""), [topic, setTopic] = useState(0), [text, setText] = useState(""), id = useId(), msg = fill(t.message, { bonjour: name.trim() ? fill(t.helloName, { nom: name.trim() }) : t.hello, sujet: t.topics[topic], texte: text.trim() }).trim();
  useTyped(`${id}n`, setName); useTyped(`${id}t`, setText);
  return (
    <div className="wr"><div className="wr-f"><h2 className="h2">{t.title}</h2>
      <label className="field" htmlFor={`${id}n`}><span>{t.name}</span><input id={`${id}n`} value={name} maxLength={30} autoComplete="given-name" onChange={(e) => setName(e.target.value)} /></label>
      <fieldset><legend>{t.about}</legend><div className="pills">{t.topics.map((x, i) => <button type="button" key={x} className="pill" aria-pressed={i === topic} onClick={() => setTopic(i)}>{x}</button>)}</div></fieldset>
      <label className="field" htmlFor={`${id}t`}><span>{t.text}</span><textarea id={`${id}t`} value={text} maxLength={500} placeholder={t.hint} onChange={(e) => setText(e.target.value)} /></label></div>
      <div className="wr-p"><p className="bubble" key={topic}>{msg}</p><a className="btn ink" target="_blank" rel="noopener" href={wa(contact.whatsapp, msg)}><Icon n="chat" s={22} />{t.send}<Arrow /></a></div></div>
  );
}
