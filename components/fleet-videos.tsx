const walkaroundVideos = [
  { slug: "white-pickup", title: "White pickup walkaround", description: "A look at the grille, front quarter, and passenger side." },
  { slug: "gray-pickup", title: "Gray pickup walkaround", description: "An exterior look at the front quarter and side profile." },
];

export function FleetVideos() {
  return (
    <section className="fleet-videos" id="vehicle-videos" aria-labelledby="vehicle-videos-heading">
      <h2 id="vehicle-videos-heading">Vehicle walkaround videos</h2>
      <p>Two client-supplied clips showing pickup exteriors.</p>
      <div className="fleet-video-grid">
        {walkaroundVideos.map(({ slug, title, description }) => (
          <figure className="fleet-video" key={slug}>
            <video controls playsInline preload="none" poster={`/media/fleet/${slug}.webp`} aria-label={title}>
              <source src={`/media/fleet/${slug}.mp4`} type="video/mp4" />
              <a href={`/media/fleet/${slug}.mp4`}>Open the {title.toLowerCase()} video</a>
            </video>
            <figcaption><h3>{title}</h3><p>{description}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
