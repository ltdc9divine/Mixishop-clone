import { useState, useEffect } from 'react';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export default function FlashCountdown() {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const tick = () => {
      const diff = end.getTime() - Date.now();
      if (diff <= 0) return setTime({ h: 0, m: 0, s: 0 });
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flashsale__countdown" data-countdown-type="hours">
      <div className="ega-badge-ctd">
        <div>
          <div className="ega-badge-ctd__item">{pad(time.h)}</div>
          <span>Giờ</span>
        </div>
        <div className="ega-badge-ctd__colon">:</div>
        <div>
          <div className="ega-badge-ctd__item">{pad(time.m)}</div>
          <span>Phút</span>
        </div>
        <div className="ega-badge-ctd__colon">:</div>
        <div className="ega-badge-ctd__s">
          <div className="ega-badge-ctd__item">{pad(time.s)}</div>
          <span>Giây</span>
        </div>
      </div>
    </div>
  );
}
