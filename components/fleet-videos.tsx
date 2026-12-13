const walkaroundVideos = [
  { slug: "white-pickup", title: "White pickup walkaround", description: "Exterior details and a look inside the cabin." },
  { slug: "gray-pickup", title: "Gray pickup walkaround", description: "A walk along the side of the pickup and a look through the windows." },
  { slug: "green-pickup", title: "Green pickup walkaround", description: "A view of the grille, front quarter, and bodywork." },
  { slug: "white-suv", title: "White SUV walkaround", description: "A look at the rear and exterior of the SUV." },
  { slug: "white-vehicle-side", title: "White vehicle walkaround", description: "A view along the side of a white vehicle." },
  { slug: "pickup-cabin", title: "Pickup cabin walkthrough", description: "An interior clip showing the driver's area and cabin." },
  { slug: "vehicle-interior", title: "Passenger cabin walkthrough", description: "A closer look at the passenger side and interior details." },
  { slug: "vehicle-introduction", title: "Vehicle introduction", description: "A presenter introduces the vehicle footage from the lot." },
  { slug: "vehicle-lot-overview", title: "Vehicle lot introduction", description: "A second presenter clip filmed beside the vehicles." },
];

export function FleetVideos() {
  return (
    <section className="fleet-videos" id="vehicle-videos" aria-labelledby="vehicle-videos-heading">
      <h2 id="vehicle-videos-heading">Vehicle walkaround videos</h2>
      <p>Client-supplied clips of vehicle exteriors, interiors, and introductions.</p>
      <div className="fleet-video-grid">
        {walkaroundVideos.map(({ slug, title, description }) => {
          const videoPath = `/media/walkarounds/${slug}`;
          return (
            <figure className="fleet-video" key={slug}>
              <video controls playsInline preload="none" poster={`${videoPath}.webp`} aria-label={title}>
                <source src={`${videoPath}.mp4`} type="video/mp4" />
                <a href={`${videoPath}.mp4`}>Open the {title.toLowerCase()} video</a>
              </video>
              <figcaption><h3>{title}</h3><p>{description}</p></figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
