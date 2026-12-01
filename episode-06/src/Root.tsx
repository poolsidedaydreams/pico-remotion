import React from 'react';
import {AbsoluteFill, Composition, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame} from 'remotion';

// Load Noto Sans Black (bundled in public/) before any frame is captured.
const fontHandle = delayRender('Loading Noto Sans Black');
const face = new FontFace('PicoSans', `url(${staticFile('NotoSans-Black.ttf')})`, {weight: '100 900'});
face
  .load()
  .then((f) => {
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(f);
    continueRender(fontHandle);
  })
  .catch(() => continueRender(fontHandle));
import {FPS, H, SCENES, TOTAL_FRAMES, W} from './lib';
import {Intro, Hook, Scene1} from './scenes6A';
import {Scene2, Scene3, Scene3b} from './scenes6B';
import {Scene4, Scene4b, Scene5, Penutup, Outro} from './scenes6C';
import {Iris} from './common';

const CHARS_ONLY = Boolean((getInputProps() as {charsOnly?: boolean}).charsOnly);

const MAP: Record<string, React.FC<{t: number}>> = {Intro, Hook, Scene1, Scene2, Scene3, Scene3b, Scene4, Scene4b, Scene5, Penutup, Outro};

// Renders whichever scene owns global frame `gf`.
const Frame: React.FC<{gf: number}> = ({gf}) => {
  const sc = SCENES.find((s) => gf >= s.start && gf < s.start + s.frames) ?? SCENES[SCENES.length - 1];
  const t = gf / FPS;
  const C = MAP[sc.id];
  return (
    <AbsoluteFill style={{backgroundColor: '#111'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        {/* charsOnly (verification mode): hide everything except the rigged characters */}
        <g visibility={CHARS_ONLY ? 'hidden' : 'visible'}>
          <C t={t} />
        </g>
        {CHARS_ONLY ? null : <Iris t={t} t0={sc.start / FPS} t1={(sc.start + sc.frames) / FPS} />}
      </svg>
    </AbsoluteFill>
  );
};

const Full: React.FC = () => <Frame gf={useCurrentFrame()} />;
const sceneComp = (start: number): React.FC => () => <Frame gf={useCurrentFrame() + start} />;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Episode" component={Full} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
    {SCENES.map((s) => (
      <Composition key={s.id} id={s.id} component={sceneComp(s.start)} durationInFrames={s.frames} fps={FPS} width={W} height={H} />
    ))}
  </>
);
