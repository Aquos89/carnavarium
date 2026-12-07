/* El Carnaval (the-carnival.html) — monta el calendario, los conceptos y el panel de ajustes.
   Los valores de EC_TWEAKS siguen en the-carnival.html (window.EC_TWEAKS, entre EDITMODE). */
ReactDOM.createRoot(document.getElementById("ecCal")).render(<window.CarnivalCalendar />);
ReactDOM.createRoot(document.getElementById("ecCon")).render(<window.CarnivalConcepts />);

const EC_TWEAKS = window.EC_TWEAKS;
function EcTweaks(){
  const [t, setTweak] = useTweaks(EC_TWEAKS);
  React.useEffect(() => {
    const d = document.documentElement;
    d.setAttribute("data-tw-bg", t.fondos);
    d.setAttribute("data-tw-rail", t.indice === "oculto" ? "off" : "on");
    d.setAttribute("data-tw-medal", t.medallas);
    window.__ecRailDelay = t.indice === "fijo" ? 0 : t.retraso;
    window.__rcSpeed = t.velocidad;
    const r = document.querySelector(".ec-rail"); if (r && t.indice === "fijo") r.classList.remove("idle");
    window.dispatchEvent(new Event("scroll"));
  }, [t]);
  return (
    <TweaksPanel>
      <TweakSection label="Secciones" />
      <TweakRadio label="Fondos" value={t.fondos} options={["color", "neutro"]} onChange={v => setTweak("fondos", v)} />
      <TweakSection label="Índice lateral" />
      <TweakRadio label="Modo" value={t.indice} options={["auto", "fijo", "oculto"]} onChange={v => setTweak("indice", v)} />
      {t.indice === "auto" && <TweakSlider label="Se oculta tras" value={t.retraso} min={1} max={8} step={0.5} unit="s" onChange={v => setTweak("retraso", v)} />}
      <TweakSection label="Mapa del reconocimiento" />
      <TweakRadio label="Colores" value={t.medallas} options={["medallas", "marca"]} onChange={v => setTweak("medallas", v)} />
      <TweakSlider label="Velocidad (ms/año)" value={t.velocidad} min={150} max={1200} step={50} onChange={v => setTweak("velocidad", v)} />
    </TweaksPanel>
  );
}
ReactDOM.createRoot(document.getElementById("ecTweaks")).render(<EcTweaks />);
