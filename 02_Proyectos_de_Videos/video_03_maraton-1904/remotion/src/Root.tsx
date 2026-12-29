import React from 'react';
import { Composition, Still } from 'remotion';
import { Maraton1904 } from './Maraton1904';
import { ThumbnailMaraton1904 } from './Thumbnail';
import timings from './data/timings.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Maraton1904"
        component={Maraton1904}
        durationInFrames={timings.totalFrames}
        fps={timings.fps}
        width={1080}
        height={1920}
      />
      <Still
        id="ThumbnailMaraton1904"
        component={ThumbnailMaraton1904}
        width={1080}
        height={1920}
      />
    </>
  );
};
