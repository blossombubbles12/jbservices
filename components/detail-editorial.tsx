import Image from "next/image";
import { detailTopics } from "@/lib/detail-topics";

export function DetailEditorial({ slug }: { slug: string }) {
  const topic = detailTopics[slug];
  if (!topic) return null;

  return (
    <section className="editorial-section light" aria-labelledby="shipment-scenario">
      <div className="shell detail-editorial">
        <div className="detail-scenario">
          <h2 id="shipment-scenario">{topic.heading}</h2>
          <p className="lead">{topic.scenario}</p>
        </div>
        <figure className="detail-figure">
          <div className="photo editorial-photo"><Image src={topic.photo.src} alt={topic.photo.alt} fill sizes="(max-width: 760px) 100vw, 52vw" /></div>
          <figcaption>{topic.photo.caption}</figcaption>
        </figure>
        <div className="detail-decisions">
          <h3>What to confirm</h3>
          <dl>
            {topic.decisions.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <div className="detail-answer">
          <h3>{topic.question}</h3>
          <p>{topic.answer}</p>
        </div>
      </div>
    </section>
  );
}
