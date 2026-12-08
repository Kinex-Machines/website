import { useEffect, useState } from 'react';
import './PixelRobotics.css';

export function PixelRobotics() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <div className="pixel-robotics" data-motion={ready ? 'playing' : 'still'} aria-hidden="true">
      <div className="pixel-robotics__scene pixel-robotics__picking" aria-hidden="true">
        <div className="pixel-robotics__viewport">
          <img className="pixel-robotics__strip" src="/art/pixel-picking-motion.png" width="7168" height="104" alt="" draggable="false" />
        </div>
      </div>
      <div className="pixel-robotics__scene pixel-robotics__sorting">
        <div className="pixel-robotics__viewport" aria-hidden="true">
          <img className="pixel-robotics__strip" src="/art/pixel-sorting-motion.png" width="7168" height="104" alt="" draggable="false" />
        </div>
      </div>
    </div>
  );
}
