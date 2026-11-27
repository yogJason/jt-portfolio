import type { ReactNode, Ref } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  cardRef?: Ref<HTMLElement>;
  id?: string;
}

const Card = ({ title, children, className = '', cardRef, id }: CardProps) => {
  return (
    <section 
      ref={cardRef}
      id={id}
      className={`max-w-4xl mx-auto my-16 py-12 px-8 text-center bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg ${className}`}
    >
      {title && (
        <h2 className="text-3xl mb-8 text-text-light dark:text-text-dark">
          {title}
        </h2>
      )}
      <div className="flex flex-col items-center max-w-3xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Card;
