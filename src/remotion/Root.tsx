import { Composition } from "remotion";
import { AnimeScene } from "./AnimeScene";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="AnimeScene"
        component={AnimeScene}
        durationInFrames={420}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
