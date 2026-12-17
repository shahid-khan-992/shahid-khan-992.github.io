import { FiCode, FiLayers, FiFileText } from "react-icons/fi";
import { FaReact, FaFigma } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import { services } from "../data/content";
import Reveal, { spotlight } from "./Reveal";

const icons = {
  code: FiCode,
  react: FaReact,
  layers: FiLayers,
  figma: FaFigma,
  file: FiFileText,
  spark: HiOutlineSparkles,
};

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <Reveal className="section-head center">
          <p className="eyebrow">
            <span className="num">02</span> What I do
          </p>
          <h2 className="section-title">
            My <span className="grad-text">domains</span> &amp; services
          </h2>
          <p className="section-sub">From the first wireframe to the final pixel on a live product.</p>
        </Reveal>

        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 90} className="card spot service" onMouseMove={spotlight}>
                <span className="idx">0{i + 1}</span>
                <span className="service-ic">
                  <Icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
