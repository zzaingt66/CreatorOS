import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Captions } from './components/Captions';
import {
  Scene01Hook,
  Scene02Organizer,
  Scene03Dehydration,
  Scene04SingleWell,
} from './scenes/Act1Setup';
import { Scene05DustWall, Scene06Collapse, Scene07DogChase } from './scenes/Act2Chaos';
import {
  Scene08LorzTriumph,
  Scene09GoldConfess,
  Scene10CarFlashback,
  Scene11Disqualified,
} from './scenes/Act3Cheater';
import {
  Scene12HicksHallucinating,
  Scene13DeadlyCocktail,
  Scene14Finale,
} from './scenes/Act4PoisonFinale';

export const Maraton1904: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#16110E' }}>
      {/* Mastered Voice + Subtle Bed + Synced SFX (-14 LUFS) */}
      <Audio src={staticFile('audio.wav')} />

      {/* ACT 1 — Hook & The Organizer's Dehydration Experiment */}
      <Sequence from={0} durationInFrames={120}>
        <Scene01Hook />
      </Sequence>
      <Sequence from={120} durationInFrames={153}>
        <Scene02Organizer />
      </Sequence>
      <Sequence from={273} durationInFrames={72}>
        <Scene03Dehydration />
      </Sequence>
      <Sequence from={345} durationInFrames={165}>
        <Scene04SingleWell />
      </Sequence>

      {/* ACT 2 — Dust Wall, Internal Bleeding, Dog Chase */}
      <Sequence from={510} durationInFrames={84}>
        <Scene05DustWall />
      </Sequence>
      <Sequence from={594} durationInFrames={117}>
        <Scene06Collapse />
      </Sequence>
      <Sequence from={711} durationInFrames={183}>
        <Scene07DogChase />
      </Sequence>

      {/* ACT 3 — The Cheater in a Car & Disqualification */}
      <Sequence from={894} durationInFrames={117}>
        <Scene08LorzTriumph />
      </Sequence>
      <Sequence from={1011} durationInFrames={81}>
        <Scene09GoldConfess />
      </Sequence>
      <Sequence from={1092} durationInFrames={153}>
        <Scene10CarFlashback />
      </Sequence>
      <Sequence from={1245} durationInFrames={42}>
        <Scene11Disqualified />
      </Sequence>

      {/* ACT 4 — Hallucination, Rat Poison Cocktail & Carried Across the Finish */}
      <Sequence from={1287} durationInFrames={198}>
        <Scene12HicksHallucinating />
      </Sequence>
      <Sequence from={1485} durationInFrames={171}>
        <Scene13DeadlyCocktail />
      </Sequence>
      <Sequence from={1656} durationInFrames={306}>
        <Scene14Finale />
      </Sequence>

      {/* Burned-in Viral Captions (1-2 words, acoustically timed) */}
      <Captions />
    </AbsoluteFill>
  );
};
