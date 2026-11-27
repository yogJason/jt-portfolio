import React, { useState, useEffect } from 'react';
import Card from './Card';
import reactIcon from '../assets/logos/react.svg';
import azureIcon from '../assets/logos/azure.svg';
import netcoreIcon from '../assets/logos/.netcore.svg';
import { SiDatabricks, SiDocker } from 'react-icons/si';
import type { IconType } from 'react-icons';
import LakebaseIcon from './LakebaseIcon';

import useScrollReveal from '../hooks/useScrollReveal';

const iconColors: Record<string, string> = {
  Docker: '#2496ED',
  Databricks: '#FF3621',
};

interface Skill {
  icon: string | IconType;
  name: string;
}

interface SkillCardProps extends Skill {
  isVisible: boolean;
  delay: number;
}

const SkillCard = ({ icon, name, isVisible, delay }: SkillCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative flex justify-center p-3 group transition-all duration-500 ease-out
        ${isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 translate-x-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {typeof icon === 'string' ? (
        <img
          src={icon}
          alt={`${name} icon`}
          className={`w-12 h-12 transition-transform duration-200 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
      ) : (
        React.createElement(icon, {
          'aria-label': `${name} icon`,
          className: `w-12 h-12 transition-transform duration-200 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`,
          color: iconColors[name] || '#FF3621',
        })
      )}
      <div
        className={`absolute -bottom-2 bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark px-3 py-2 rounded text-sm 
        shadow-lg pointer-events-none transition-all duration-200 ${
          isHovered 
            ? 'opacity-100 translate-y-full' 
            : 'opacity-0 translate-y-[90%]'
        }`}
      >
        {name}
      </div>
    </div>
  );
};

const Skills = () => {
  const skillsList: Skill[] = [
    { icon: reactIcon, name: 'React' },
    { icon: netcoreIcon, name: 'ASP.NET Core' },
    { icon: SiDocker, name: 'Docker' },
    { icon: SiDatabricks, name: 'Databricks' },
    { icon: LakebaseIcon, name: 'Lakebase' },
    { icon: azureIcon, name: 'Azure' },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useScrollReveal();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    const currentElement = sectionRef.current;
    
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [sectionRef]);

  return (
    <Card
      title="Skills"
      cardRef={sectionRef}
      id="skills"
      className="py-16 px-8"
    >
      <div className="flex flex-wrap justify-center items-center gap-12 max-w-3xl mx-auto w-full">
        {skillsList.map((skill, index) => (
          <SkillCard
            key={index}
            icon={skill.icon}
            name={skill.name}
            isVisible={isVisible}
            delay={index * 150} // 150ms delay between each icon
          />
        ))}
      </div>
    </Card>
  );
};

export default Skills;