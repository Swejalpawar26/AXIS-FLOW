import { useCarousel } from '../hooks/useCarousel.js';
import slide1 from '../assets/slide1.jpeg';
import slide2 from '../assets/slide2.jpeg';
import slide3 from '../assets/slide3.jpeg';
import slide4 from '../assets/slide4.jpeg';

const SLIDES = [slide1, slide2, slide3, slide4];

export default function PhoneMockup() {
  const activeIndex = useCarousel(SLIDES.length, 3000);

  return (
    <div className="phone-screen">
      {SLIDES.map((src, index) => (
        <div key={src} className={`phone-slide${index === activeIndex ? ' active' : ''}`}>
          <img src={src} alt={`AxisFlow slide ${index + 1}`} />
        </div>
      ))}
    </div>
  );
}
