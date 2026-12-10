'use client';

import CountUp from 'react-countup';

const stats = [
  {
    num: 6,
    text: 'Years Of Experience',
  },
  {
    num: 2,
    text: 'Projects Completed',
  },
  {
    num: 8,
    text: 'Technologies Mastered',
  },
  {
    num: 250,
    text: 'Code Commits',
  },
];

export default function Stats() {
  return (
    <section className="py-8 md:py-20">
      <div className="container mx-auto px-4">
        {/* Grid 2 kolom mobile, 4 kolom desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
          {stats.map((item, index) => {
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <CountUp
                  end={item.num}
                  duration={5}
                  delay={2}
                  className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-[#FFFFFF]"
                />
                <p className="text-[#8892b0] text-sm md:text-base mt-2">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}