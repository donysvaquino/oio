import { useEffect, useRef, useState } from "react";
import ".././Slider.css";

import img21 from "../assets/img21.webp";
import img22 from "../assets/img22.webp";
import img23 from "../assets/img23.webp";
import img24 from "../assets/img24.webp";
import img25 from "../assets/img25.webp";

const slides = [
  [img21, "Visão em três quartos dos óculos OIO pretos, com lentes escuras e componentes frontais."],
  [img22, "Detalhe de uma lente escura dos óculos OIO, com dois componentes circulares e um ponto luminoso na armação."],
  [img23, "Detalhe da ponte e das plaquetas nasais dos óculos OIO."],
  [img24, "Detalhe da ponta de uma haste preta dos óculos OIO."],
  [img25, "Vista frontal dos óculos OIO pretos com lentes escuras e componentes circulares."],
];
const initialSlide = 2;

export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(initialSlide);
  const currentSlideRef = useRef(initialSlide);
  const sliderRef = useRef(null);
  const slideRefs = useRef([]);
  const [announceSlide, setAnnounceSlide] = useState(false);

  const centerSlide = (index, behavior = "smooth") => {
    const slider = sliderRef.current;
    const slide = slideRefs.current[index];

    if (!slider || !slide) return;

    const left =
      slide.offsetLeft - (slider.clientWidth - slide.clientWidth) / 2;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : behavior;
    slider.scrollTo({ left, behavior: motion });
  };

  const goToSlide = (index) => {
    centerSlide(index);
    currentSlideRef.current = index;
    setCurrentSlide(index);
    setAnnounceSlide(true);
  };

  useEffect(() => {
    centerSlide(initialSlide, "instant");

    const centerCurrentSlide = () =>
      centerSlide(currentSlideRef.current, "instant");
    window.addEventListener("resize", centerCurrentSlide);

    return () => window.removeEventListener("resize", centerCurrentSlide);
  }, []);

  const updateCurrentSlide = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const sliderCenter = slider.scrollLeft + slider.clientWidth / 2;
    const closestSlide = slideRefs.current.reduce(
      (closest, slide, index) => {
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(sliderCenter - slideCenter);

        return distance < closest.distance ? { index, distance } : closest;
      },
      { index: 0, distance: Infinity },
    );

    currentSlideRef.current = closestSlide.index;
    setCurrentSlide(closestSlide.index);
  };

  return (
    <section className="close-up" aria-labelledby="close-up-title">
      <h2 id="close-up-title">Um olhar mais aproximado</h2>
      <p>
        Veja a armação, as lentes e a posição dos componentes em diferentes ângulos.
      </p>

      <div className="slider" role="region" aria-roledescription="carrossel" aria-label="Detalhes dos óculos OIO">
        <button
          className="slider__control slider__control--previous"
          type="button"
          aria-label="Imagem anterior"
          disabled={currentSlide === 0}
          onClick={() => goToSlide(currentSlide - 1)}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div
          className="slider__viewport"
          ref={sliderRef}
          onScroll={updateCurrentSlide}
        >
          <ul className="slider__track">
            {slides.map(([image, alt], index) => (
              <li
                className="slider__slide"
                key={image}
                aria-hidden={index !== currentSlide}
                ref={(slide) => {
                  slideRefs.current[index] = slide;
                }}
              >
                <img loading="lazy" decoding="async" src={image} alt={alt} />
              </li>
            ))}
          </ul>
        </div>

        <button
          className="slider__control slider__control--next"
          type="button"
          aria-label="Próxima imagem"
          disabled={currentSlide === slides.length - 1}
          onClick={() => goToSlide(currentSlide + 1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <p className="visually-hidden" role="status" aria-live="polite">
        {announceSlide ? `Imagem ${currentSlide + 1} de ${slides.length}: ${slides[currentSlide][1]}` : ""}
      </p>
    </section>
  );
}
