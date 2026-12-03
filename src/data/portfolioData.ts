import aumiScriptImg from '../assets/logos/aumi-script.png';
import logoVinos from '../assets/logos/logo-vinos.png';
import logoRefrescae from '../assets/logos/logo-refrescae.png';
import logoAmelia from '../assets/logos/logo-amelia.png';
import logoLivia from '../assets/logos/logo-livia.png';
import logoBemMeCheira from '../assets/logos/logo-bemmecheira.png';
import logoCasoAberto from '../assets/logos/logo-casoaberto.png';

import postFraqTopo from '../assets/posts/post-1-fraq-topo.jpg';
import postStaticBasico from '../assets/posts/post-2-static-basico.jpg';
import postHappyHour from '../assets/posts/post-3-happy-hour.jpg';
import postFraqTashaTracie from '../assets/posts/post-4-fraq-tasha-tracie.jpg';
import postProcesso from '../assets/posts/post-5-processo.jpg';
import postStaticCamiseta from '../assets/posts/post-6-static-camiseta.jpg';

export const AUMI_WORDMARK_IMG = aumiScriptImg;

export interface ServiceItem {
  number: string;
  title: string;
  detail: string;
}

export interface LogoProject {
  id: string;
  name: string;
  category: string;
  image: string;
  alt: string;
}

export interface SocialPostProject {
  id: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  baseRotate: number;
  hoverRotate: number;
  tapeColor: '#DCE78B' | '#E680B1';
  tapeRotate: number;
  floatClass: 'animate-float-a' | 'animate-float-b' | 'animate-float-c';
  floatDelay: string;
}

export const CONTACT_LINKS = {
  whatsapp: 'https://wa.me/message/VRWDK7S4KWHLC1',
  instagram: 'https://www.instagram.com/estudioaumi/',
  instagramHandle: '@estudioaumi',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'IDENTIDADE VISUAL',
    detail: 'Logotipos, sistemas gráficos e direção estética com personalidade autoral.',
  },
  {
    number: '02',
    title: 'DESIGN DE POSTS',
    detail: 'Peças editoriais para redes sociais com composição expressiva e ritmo visual.',
  },
  {
    number: '03',
    title: 'ALINHAMENTO VISUAL',
    detail: 'Organização de feed, consistência tipográfica e unidade para toda a marca.',
  },
];

export const LOGO_PROJECTS: LogoProject[] = [
  {
    id: 'vinos-pizzaria',
    name: "VINO'S PIZZARIA",
    category: 'Identidade Visual',
    image: logoVinos,
    alt: "Logotipo Vino's Pizzaria desenvolvido pelo Estúdio Aumi",
  },
  {
    id: 'refrescae',
    name: 'REFRESCAE',
    category: 'Ilustração & Marca',
    image: logoRefrescae,
    alt: 'Logotipo ilustrado Refrescae desenvolvido pelo Estúdio Aumi',
  },
  {
    id: 'amelia-bakery',
    name: 'AMÉLIA BAKERY',
    category: 'Identidade Visual',
    image: logoAmelia,
    alt: 'Logotipo Amélia Bakery desenvolvido pelo Estúdio Aumi',
  },
  {
    id: 'livia',
    name: 'LIVIA',
    category: 'Identidade Visual',
    image: logoLivia,
    alt: 'Logotipo Livia desenvolvido pelo Estúdio Aumi',
  },
  {
    id: 'bem-me-cheira',
    name: 'BEM ME CHEIRA',
    category: 'Self Care & Marca',
    image: logoBemMeCheira,
    alt: 'Logotipo Bem me Cheira Self Care desenvolvido pelo Estúdio Aumi',
  },
  {
    id: 'caso-aberto',
    name: 'CASO ABERTO',
    category: 'True Crime Podcast',
    image: logoCasoAberto,
    alt: 'Logotipo Caso Aberto True Crime Podcast desenvolvido pelo Estúdio Aumi',
  },
];

export const SOCIAL_POSTS: SocialPostProject[] = [
  {
    id: 'fraq-girls-topo',
    indexLabel: '01',
    name: 'FRAQ GIRLS',
    subtitle: 'O Topo Também É Nosso',
    image: postFraqTopo,
    alt: 'Arte para redes sociais @fraqgirls.rap: O Topo Também É Nosso — Por que mulheres ainda precisam lutar por espaço no rap?',
    baseRotate: 9.5,
    hoverRotate: 3,
    tapeColor: '#DCE78B',
    tapeRotate: -4,
    floatClass: 'animate-float-a',
    floatDelay: '0s',
  },
  {
    id: 'static-club-basico',
    indexLabel: '02',
    name: 'STATIC CLUB',
    subtitle: 'O Básico Nunca Sai de Moda',
    image: postStaticBasico,
    alt: 'Arte para redes sociais STATICCLUB.WEAR: O básico nunca sai de moda',
    baseRotate: -10.5,
    hoverRotate: -3.5,
    tapeColor: '#E680B1',
    tapeRotate: 3.5,
    floatClass: 'animate-float-b',
    floatDelay: '-1.8s',
  },
  {
    id: 'cafeteria-happy-hour',
    indexLabel: '03',
    name: 'CAFETERIA',
    subtitle: 'Happy Hour 20% Off',
    image: postHappyHour,
    alt: 'Arte para redes sociais de cafeteria: Happy Hour 20% off de terça a domingo, das 8:00AM às 10:00AM',
    baseRotate: -15.5,
    hoverRotate: -5.5,
    tapeColor: '#E680B1',
    tapeRotate: 5,
    floatClass: 'animate-float-c',
    floatDelay: '-3.1s',
  },
  {
    id: 'fraq-girls-tasha-tracie',
    indexLabel: '04',
    name: 'FRAQ GIRLS',
    subtitle: 'Tasha & Tracie',
    image: postFraqTashaTracie,
    alt: 'Arte para redes sociais @fraqgirls.rap: Tasha & Tracie: muito além da música.',
    baseRotate: 10.5,
    hoverRotate: 3.5,
    tapeColor: '#E680B1',
    tapeRotate: -3,
    floatClass: 'animate-float-b',
    floatDelay: '-0.9s',
  },
  {
    id: 'elisa-kael-processo',
    indexLabel: '05',
    name: 'ELISA KAEL',
    subtitle: 'Neuropsicologia',
    image: postProcesso,
    alt: 'Arte para redes sociais Elisa Kael: Ser adulto é um processo, não um destino',
    baseRotate: -4.2,
    hoverRotate: -1,
    tapeColor: '#DCE78B',
    tapeRotate: 2.5,
    floatClass: 'animate-float-c',
    floatDelay: '-2.4s',
  },
  {
    id: 'static-club-camiseta',
    indexLabel: '06',
    name: 'STATIC CLUB',
    subtitle: 'Como Uma Camiseta',
    image: postStaticCamiseta,
    alt: 'Arte para redes sociais STATICCLUB.WEAR: Como uma camiseta pode transformar todo o seu look?',
    baseRotate: 5.8,
    hoverRotate: 1.5,
    tapeColor: '#E680B1',
    tapeRotate: -4.5,
    floatClass: 'animate-float-a',
    floatDelay: '-4.0s',
  },
];
