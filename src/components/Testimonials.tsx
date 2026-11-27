import { FaQuoteLeft } from 'react-icons/fa';
import useScrollReveal, { type RevealEffect } from '../hooks/useScrollReveal';
import Card from './Card';

// Excerpts from LinkedIn recommendations. Keep wording verbatim; use … for cuts.
interface Testimonial {
  highlight: string;
  quote: string;
  name: string;
  title: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    highlight: "My 'right-hand' man",
    quote:
      "Jason has rapidly become my 'right-hand' man, and I can always rely on him to deliver high-quality code on time. … He aptly performs at a mid-to-senior developer level and would be a versatile asset to any team - other teams are vying for his time now that he has proven himself.",
    name: 'John Mikalauskas',
    title: 'Principal Software Engineer',
    initials: 'JM',
  },
  {
    highlight: 'A pillar of our team',
    quote:
      'Jason consistently demonstrates exceptional technical proficiency, a sharp willingness to learn, and an unwavering commitment to collaboration. … His proactive mindset, paired with a cooperative spirit, makes him not just a strong individual contributor—but a pillar of our team dynamic.',
    name: 'Gabriel Ndubuisi',
    title: 'Software Developer, Community Care Inc',
    initials: 'GN',
  },
];

interface TestimonialCardProps {
  t: Testimonial;
  effect: RevealEffect;
  delay: number;
}

const TestimonialCard = ({ t, effect, delay }: TestimonialCardProps) => {
  const cardRef = useScrollReveal(effect, delay);

  return (
    <figure
      ref={cardRef}
      className="flex flex-col h-full bg-background-light dark:bg-background-dark rounded-xl p-6 shadow-md hover:-translate-y-1 hover:shadow-lg"
    >
      <FaQuoteLeft className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
      <p className="text-xl font-semibold text-text-light dark:text-text-dark mb-3">
        {t.highlight}
      </p>
      <blockquote className="text-textSecondary-light dark:text-textSecondary-dark mb-6 flex-grow">
        “{t.quote}”
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white text-sm font-bold">
          {t.initials}
        </span>
        <span>
          <span className="block font-semibold text-text-light dark:text-text-dark">{t.name}</span>
          <span className="block text-sm text-textSecondary-light dark:text-textSecondary-dark">{t.title}</span>
        </span>
      </figcaption>
    </figure>
  );
};

const Testimonials = () => {
  const sectionRef = useScrollReveal('fade-up', 0);

  return (
    <Card title="What People Say" cardRef={sectionRef} id="testimonials">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
        {testimonials.map((t, i) => (
          <TestimonialCard
            key={t.name}
            t={t}
            effect={i % 2 === 0 ? 'fade-right' : 'fade-left'}
            delay={400 + i * 200}
          />
        ))}
      </div>
      <a
        href="https://www.linkedin.com/in/jason-thao/details/recommendations/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 text-sm text-primary hover:underline"
      >
        Read the full recommendations on LinkedIn →
      </a>
    </Card>
  );
};

export default Testimonials;
