'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

const Countdown = () => {
  const [weddingDate] = useState(() => {
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    futureDate.setMonth(5); // June
    futureDate.setDate(15);
    futureDate.setHours(16, 0, 0, 0);
    return futureDate;
  });
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +weddingDate - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return newTimeLeft;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-4 bg-card-foreground/5 p-4">
        <Calendar className="h-6 w-6 text-primary" />
        <CardTitle className="font-headline text-2xl">Countdown to the Big Day</CardTitle>
      </CardHeader>
      <CardContent className="p-6 md:p-8">
        <p className="text-center text-muted-foreground mb-6">
          Until we say "I do" on {weddingDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          {timeUnits.map((unit) => (
            <div
              key={unit.label}
              className="bg-background rounded-lg p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="text-muted-foreground uppercase text-sm tracking-widest mt-1">{unit.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default Countdown;
