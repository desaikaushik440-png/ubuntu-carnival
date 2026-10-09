import { useEffect, useState } from "react";

function Countdown() {
  const targetDate = new Date("2026-12-11T09:00:00+05:30").getTime();

  const calculateTime = () => {
    const difference = targetDate - new Date().getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),
      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),
      seconds: Math.floor(
        (difference / 1000) % 60
      ),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      <div className="countdown-title">
        THE CARNIVAL BEGINS IN
      </div>

      <div className="countdown-grid">
        <div className="countdown-box">
          <strong>{String(time.days).padStart(2, "0")}</strong>
          <span>DAYS</span>
        </div>

        <div className="countdown-separator">:</div>

        <div className="countdown-box">
          <strong>{String(time.hours).padStart(2, "0")}</strong>
          <span>HOURS</span>
        </div>

        <div className="countdown-separator">:</div>

        <div className="countdown-box">
          <strong>{String(time.minutes).padStart(2, "0")}</strong>
          <span>MINUTES</span>
        </div>

        <div className="countdown-separator">:</div>

        <div className="countdown-box">
          <strong>{String(time.seconds).padStart(2, "0")}</strong>
          <span>SECONDS</span>
        </div>
      </div>
    </div>
  );
}

export default Countdown;
