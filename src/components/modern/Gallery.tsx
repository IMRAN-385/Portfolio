import Image from "next/image";

const galleryImages = [
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "Mountain and forest view",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Sunset landscape",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    alt: "Green field view",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    alt: "Golden hour nature view",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    alt: "Cloudy mountain landscape",
  },
];

export default function Gallery() {
  return (
    <section className="portfolio-section gallery-section">
      <h2>◉ I like the earth</h2>

      <p>Please don&apos;t make me pick just one picture.</p>

      <div className="gallery">
        {galleryImages.map((image) => (
          <div className="gallery-image" key={image.src}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 650px) 20vw, 180px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}