import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import House from "./House";

const ALL = ["salon", "chambre", "bureau", "entree"];
const only = (...on) => Object.fromEntries(ALL.map((id) => [id, on.includes(id)]));

const SCENES = {
  home: { lights: only("salon", "entree"), alarm: false },
  work: { lights: only("bureau"), alarm: false },
  leave: { lights: only(), alarm: true },
  day: { theme: "day" },
  night: { theme: "night" },
};

export default function HomeDemo({ theme, setTheme }) {
  const { t } = useTranslation();
  const [lights, setLights] = useState(only());
  const [alarm, setAlarm] = useState(false);
  const [pulse, setPulse] = useState(null);
  // On garde des clés et non du texte, pour que la conversation suive la langue.
  const [chat, setChat] = useState({ reply: null });
  const timer = useRef(0);
  const count = useRef(0);
  const root = useRef(null);

  // Prévient le fond (Backdrop) pour qu'une onde parte de la maison
  const wave = (gold) => {
    const box = root.current.querySelector(".house").getBoundingClientRect();
    window.dispatchEvent(new CustomEvent("house-signal", { detail: { x: box.x + box.width / 2, y: box.y + box.height / 2, gold } }));
  };

  // La maison se construit, puis les lumières s'allument
  useEffect(() => {
    timer.current = setTimeout(() => {
      setLights(only("salon", "bureau"));
      setChat({ reply: { key: "demo.hello" } });
      wave(true);
    }, 1900);
    return () => clearTimeout(timer.current);
  }, []);

  const send = (id) => {
    const scene = SCENES[id];
    clearTimeout(timer.current);
    setChat({ say: `demo.commands.${id}.say`, reply: null });
    setPulse({ n: ++count.current, rooms: ALL });
    timer.current = setTimeout(() => {
      if (scene.lights) { setLights(scene.lights); setAlarm(scene.alarm); }
      wave(id !== "leave");
      if (scene.theme) setTheme(scene.theme);
      setChat({ say: `demo.commands.${id}.say`, reply: { key: `demo.commands.${id}.reply` } });
    }, 750);
  };

  const toggle = (id) => {
    clearTimeout(timer.current);
    const on = !lights[id];
    setLights({ ...lights, [id]: on });
    setPulse({ n: ++count.current, rooms: [id] });
    setChat({ reply: { key: `demo.manual.${on ? "on" : "off"}`, room: id } });
  };

  const { say, reply } = chat;
  const commands = ["home", "work", "leave", theme === "day" ? "night" : "day"];

  return (
    <section ref={root} className="demo" aria-label={t("demo.label")}>
      <House
        lights={lights}
        alarm={alarm}
        pulse={pulse}
        onToggle={toggle}
        name={(id) => t(`demo.rooms.${id}`)}
      />
      <div className="console">
        <div className="chat" aria-live="polite">
          {say && <p className="msg msg-me">{t(say)}</p>}
          {reply
            ? <p className="msg">{t(reply.key, { room: reply.room && t(`demo.rooms.${reply.room}`) })}</p>
            : <p className="msg msg-wait" aria-hidden="true"><i /><i /><i /></p>}
        </div>
        <p className="hint">{t("demo.hint")}</p>
        <div className="commands">
          {commands.map((id) => (
            <button key={id} type="button" onClick={() => send(id)}>{t(`demo.commands.${id}.say`)}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
