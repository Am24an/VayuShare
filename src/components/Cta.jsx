import data from "../data/cta.json";
import PlayButton from "./PlayButton.jsx";

export default function Cta() {
  return (
    <section className="section cta">
      <div className="wrap">
        <h2>{data.title}</h2>
        <p>{data.text}</p>
        <PlayButton text={data.buttonText} light />
      </div>
    </section>
  );
}
