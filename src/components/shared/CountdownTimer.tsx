"use client";

import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

const calculateTimeLeft = (target: string): TimeLeft => {
  const difference = +new Date(target) - +new Date();
  let timeLeft: TimeLeft = {};

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }
  return timeLeft;
};

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({});
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setTimeLeft(calculateTimeLeft(targetDate));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const labelsMap: { [key: string]: string } = {
    days: "Hari",
    hours: "Jam",
    minutes: "Menit",
    seconds: "Detik",
  };

  if (!isMounted) {
    return (
      <div className="grid grid-flow-col gap-2 sm:gap-3 md:gap-4 text-center auto-cols-max justify-center md:justify-start">
        {[ {label: 'Hari', value: '--'}, {label: 'Jam', value: '--'}, {label: 'Menit', value: '--'}, {label: 'Detik', value: '--'} ].map(item => (
          <div key={item.label} className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content bg-primary-foreground/20 items-center min-w-[60px] sm:min-w-[70px]">
            <span className="font-mono text-2xl sm:text-3xl lg:text-4xl text-accent">
              <span>{item.value}</span>
            </span>
            <span className="text-xs sm:text-sm uppercase">{item.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-flow-col gap-2 sm:gap-3 md:gap-4 text-center auto-cols-max justify-center md:justify-start">
      {timeLeft.days !== undefined ? (
        Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col p-3 bg-primary-foreground/20 rounded-lg shadow-md items-center min-w-[60px] sm:min-w-[70px]">
            <span className="font-mono text-3xl sm:text-4xl lg:text-5xl text-accent">
              {String(value).padStart(2, '0')}
            </span>
            <span className="text-xs sm:text-sm uppercase">{labelsMap[unit]}</span>
          </div>
        ))
      ) : (
        <p className="text-xl font-semibold text-accent">Waktu penawaran telah berakhir!</p>
      )}
    </div>
  );
}
