import data from "../data/cta.json";
import PlayButton from "./PlayButton.jsx";

export default function Cta() {
  return (
    <section className="section cta" aria-labelledby="cta-heading">
      <div className="wrap cta-inner">
        <h2 id="cta-heading">{data.title}</h2>
        <p>{data.text}</p>
        <PlayButton text={data.buttonText} light />
      </div>
    </section>
  );
}
