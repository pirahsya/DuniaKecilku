import {
  ClueBambooIllustration,
  ClueDishIllustration,
  ClueMapIllustration,
  CultureClothingIllustration,
  CultureDiversityIllustration,
  CultureFoodIllustration,
  CultureHouseIllustration,
  CultureMusicIllustration,
  CultureRealWorldBanner,
  CultureRespectIllustration,
  CultureStepBatikIllustration,
  CultureStepClapIllustration,
  CultureStepFoodIllustration,
  CultureStepSmileIllustration,
  CultureThemePreview,
} from '../../assets/illustrations/cultureIllustrations';
import {
  FlowerClueIllustration,
  GoldMedalIllustration,
  LeafClueIllustration,
  SoilClueIllustration,
} from '../../assets/illustrations/habitatIllustrations';
import {
  ClueGardenFarmIllustration,
  ClueSoapWaterIllustration,
  ClueWaterGlassIllustration,
  FoodBalancedPlateIllustration,
  FoodFruitsVeggiesIllustration,
  FoodHealthyHabitIllustration,
  FoodRealWorldBanner,
  FoodSourcesIllustration,
  FoodStepColorIllustration,
  FoodStepRinseIllustration,
  FoodStepWashIllustration,
  FoodStepWaterIllustration,
  FoodWashHandsIllustration,
} from '../../assets/illustrations/healthyFoodIllustrations';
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
  ClueSoapIllustration,
  ClueToyboxIllustration,
  ClueTrustedAdultIllustration,
  SelfBodyPartsIllustration,
  SelfBoundaryIllustration,
  SelfDifferencesIllustration,
  SelfHygieneIllustration,
  SelfIndependenceIllustration,
  SelfRealWorldBanner,
  SelfStepBodyIllustration,
  SelfStepTidyIllustration,
  SelfStepVoiceIllustration,
  SelfStepWashIllustration,
} from '../../assets/illustrations/selfBodyIllustrations';
import {
  ClueCatIllustration,
  ClueLibraryIllustration,
  ClueTrashIllustration,
  SocialAnimalsAroundIllustration,
  SocialCareAnimalsIllustration,
  SocialEnvPreview,
  SocialFacilitiesIllustration,
  SocialGoodBehaviorIllustration,
  SocialHomeSchoolIllustration,
  SocialRealWorldBanner,
  SocialStepAnimalSafeIllustration,
  SocialStepLookAroundIllustration,
  SocialStepPoliteIllustration,
  SocialStepTrashIllustration,
} from '../../assets/illustrations/socialEnvIllustrations';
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
    case 'theme_lingkungan':
      return <SocialEnvPreview className={className} />;
    case 'theme_budaya':
      return <CultureThemePreview className={className} />;

    /* T1 — Diriku dan Tubuhku */
    case 'self_tubuh':
      return <SelfBodyPartsIllustration className={className} />;
    case 'self_berbeda':
      return <SelfDifferencesIllustration className={className} />;
    case 'self_bersih':
      return <SelfHygieneIllustration className={className} />;
    case 'self_aman':
      return <SelfBoundaryIllustration className={className} />;
    case 'self_mandiri':
      return <SelfIndependenceIllustration className={className} />;
    case 'self_rw_banner':
      return <SelfRealWorldBanner className={className} />;
    case 'self_rw_1':
      return <SelfStepBodyIllustration className={className} />;
    case 'self_rw_2':
      return <SelfStepWashIllustration className={className} />;
    case 'self_rw_3':
      return <SelfStepVoiceIllustration className={className} />;
    case 'self_rw_4':
      return <SelfStepTidyIllustration className={className} />;
    case 'clue_sabun':
      return <ClueSoapIllustration className={className} />;
    case 'clue_mainan':
      return <ClueToyboxIllustration className={className} />;
    case 'clue_pendamping':
      return <ClueTrustedAdultIllustration className={className} />;

    /* T2 — Lingkungan dan Kehidupan Sosial */
    case 'social_rumah_sekolah':
      return <SocialHomeSchoolIllustration className={className} />;
    case 'social_fasilitas':
      return <SocialFacilitiesIllustration className={className} />;
    case 'social_sopan':
      return <SocialGoodBehaviorIllustration className={className} />;
    case 'social_hewan':
      return <SocialAnimalsAroundIllustration className={className} />;
    case 'social_sayang_hewan':
      return <SocialCareAnimalsIllustration className={className} />;
    case 'social_rw_banner':
      return <SocialRealWorldBanner className={className} />;
    case 'social_rw_1':
      return <SocialStepLookAroundIllustration className={className} />;
    case 'social_rw_2':
      return <SocialStepTrashIllustration className={className} />;
    case 'social_rw_3':
      return <SocialStepAnimalSafeIllustration className={className} />;
    case 'social_rw_4':
      return <SocialStepPoliteIllustration className={className} />;
    case 'clue_sampah':
      return <ClueTrashIllustration className={className} />;
    case 'clue_kucing':
      return <ClueCatIllustration className={className} />;
    case 'clue_perpus':
      return <ClueLibraryIllustration className={className} />;

    /* T3 — Budayaku */
    case 'culture_indonesia':
      return <CultureDiversityIllustration className={className} />;
    case 'culture_pakaian':
      return <CultureClothingIllustration className={className} />;
    case 'culture_rumah_adat':
      return <CultureHouseIllustration className={className} />;
    case 'culture_musik':
      return <CultureMusicIllustration className={className} />;
    case 'culture_kuliner':
      return <CultureFoodIllustration className={className} />;
    case 'culture_rukun':
      return <CultureRespectIllustration className={className} />;
    case 'culture_rw_banner':
      return <CultureRealWorldBanner className={className} />;
    case 'culture_rw_1':
      return <CultureStepBatikIllustration className={className} />;
    case 'culture_rw_2':
      return <CultureStepClapIllustration className={className} />;
    case 'culture_rw_3':
      return <CultureStepFoodIllustration className={className} />;
    case 'culture_rw_4':
      return <CultureStepSmileIllustration className={className} />;
    case 'clue_peta':
      return <ClueMapIllustration className={className} />;
    case 'clue_bambu':
      return <ClueBambooIllustration className={className} />;
    case 'clue_sajian':
      return <ClueDishIllustration className={className} />;

    /* T4 — Makanan Sehat */
    case 'food_bergizi':
      return <FoodBalancedPlateIllustration className={className} />;
    case 'food_buah_sayur':
      return <FoodFruitsVeggiesIllustration className={className} />;
    case 'food_sumber':
      return <FoodSourcesIllustration className={className} />;
    case 'food_kebiasaan':
      return <FoodHealthyHabitIllustration className={className} />;
    case 'food_cuci_bersih':
      return <FoodWashHandsIllustration className={className} />;
    case 'food_rw_banner':
      return <FoodRealWorldBanner className={className} />;
    case 'food_rw_1':
      return <FoodStepWashIllustration className={className} />;
    case 'food_rw_2':
      return <FoodStepColorIllustration className={className} />;
    case 'food_rw_3':
      return <FoodStepRinseIllustration className={className} />;
    case 'food_rw_4':
      return <FoodStepWaterIllustration className={className} />;
    case 'clue_tangan':
      return <ClueSoapWaterIllustration className={className} />;
    case 'clue_air':
      return <ClueWaterGlassIllustration className={className} />;
    case 'clue_kebun':
      return <ClueGardenFarmIllustration className={className} />;
  }
}
