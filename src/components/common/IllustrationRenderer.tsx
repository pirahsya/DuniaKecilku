import {
  FlowerClueIllustration,
  GoldMedalIllustration,
  LeafClueIllustration,
  SoilClueIllustration,
} from '../../assets/illustrations/habitatIllustrations';
import {
  AntIllustration,
  BeeIllustration,
  ButterflyIllustration,
  CaterpillarIllustration,
  LadybugIllustration,
} from '../../assets/illustrations/insectIllustrations';
import {
  RealWorldBannerIllustration,
  StepGardenIllustration,
  StepObserveColorsIllustration,
  StepSafeDistanceIllustration,
  StepShareStoryIllustration,
} from '../../assets/illustrations/realWorldIllustrations';
import {
  AnimalsThemePreview,
  BodyThemePreview,
  FoodThemePreview,
  HomeThemePreview,
  InsectsThemePreview,
} from '../../assets/illustrations/themePreviews';
import type { IllustrationId } from '../../types/theme';

interface IllustrationRendererProps {
  id: IllustrationId;
  className?: string;
}

/**
 * Pemeta terpusat dari ID ilustrasi (string data) ke komponen SVG.
 * Memisahkan data tema dari komponen JSX agar tema baru dapat ditambah secara deklaratif.
 */
export function IllustrationRenderer({ id, className }: IllustrationRendererProps) {
  switch (id) {
    case 'insect_kupu':
      return <ButterflyIllustration className={className} />;
    case 'insect_lebah':
      return <BeeIllustration className={className} />;
    case 'insect_semut':
      return <AntIllustration className={className} />;
    case 'insect_kepik':
      return <LadybugIllustration className={className} />;
    case 'insect_ulat':
      return <CaterpillarIllustration className={className} />;
    case 'theme_serangga':
      return <InsectsThemePreview className={className} />;
    case 'theme_tubuhku':
      return <BodyThemePreview className={className} />;
    case 'theme_hewan':
      return <AnimalsThemePreview className={className} />;
    case 'theme_makanan':
      return <FoodThemePreview className={className} />;
    case 'theme_rumah':
      return <HomeThemePreview className={className} />;
    case 'rw_banner':
      return <RealWorldBannerIllustration className={className} />;
    case 'rw_step_1':
      return <StepGardenIllustration className={className} />;
    case 'rw_step_2':
      return <StepSafeDistanceIllustration className={className} />;
    case 'rw_step_3':
      return <StepObserveColorsIllustration className={className} />;
    case 'rw_step_4':
      return <StepShareStoryIllustration className={className} />;
    case 'clue_bunga':
      return <FlowerClueIllustration className={className} />;
    case 'clue_daun':
      return <LeafClueIllustration className={className} />;
    case 'clue_tanah':
      return <SoilClueIllustration className={className} />;
    case 'medal_gold':
      return <GoldMedalIllustration className={className} />;
  }
}
