import React from "react";
import styled from "styled-components";
import { Badge } from "./Pricing";

// portrety
import PortraitOlaf from "../assets/portret_OLAF.jpg";
import PortraitIwo from "../assets/portret_IWO.jpg";
import PortraitSandra from "../assets/portret_SANDRA.jpg";
import PortraitTomek from "../assets/portret_TOMEK_1.jpg";
import PortraitZuza from "../assets/portret_ZUZA.jpg";
import PortraitLukasz from "../assets/portret_LUKASZ.jpg";
import PortraitMichal from "../assets/portret_MICHAL.jpg";
import PortraitAdam from "../assets/adam.jpeg";
import PortraitAntek from "../assets/antek.jpeg";
import PortraitMartyna from "../assets/martyna.jpeg";
import PortraitGosia from "../assets/portret_GOSIA.jpg";

type Coach = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  crop?: {
    desktop?: string;
    mobile?: string;
  };
};

const Wrap = styled.section`
  padding: 60px 20px;
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Na mobile chowamy grid i używamy karuzeli */
  @media (max-width: 700px) {
    display: none;
  }
`;

const Carousel = styled.div`
  display: none;

  @media (max-width: 700px) {
    display: flex;
    gap: 12px;
    margin-top: 16px;
    overflow-x: auto;
    padding-bottom: 10px;
    scroll-snap-type: x mandatory;

    & > * {
      flex: 0 0 80%;
      max-width: 80%;
      scroll-snap-align: center;
    }
  }
`;

/** --- 3D flip card (desktop/tablet) --- */
const CardWrap = styled.div`
  perspective: 1000px;
`;

const CardInner = styled.button<{ flipped: boolean }>`
  all: unset;
  position: relative;
  width: 100%;
  border-radius: 18px;
  aspect-ratio: 4 / 5.2;
  cursor: pointer;
  transform-style: preserve-3d;
  transition:
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s,
    border-color 0.3s,
    background 0.3s;
  border: 2px solid ${({ theme }) => theme.colors.teal};
  box-shadow: 0 12px 32px rgba(15, 124, 143, 0.45);
  background: radial-gradient(
    170% 170% at 50% 0%,
    rgba(15, 124, 143, 0.4),
    rgba(5, 15, 25, 0.95)
  );
  transform: ${({ flipped }) =>
    flipped ? "rotateY(180deg)" : "rotateY(0deg)"};
  will-change: transform;

  &:hover,
  &:focus-visible {
    box-shadow: 0 18px 42px rgba(15, 124, 143, 0.6);
  }
`;

const Face = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 18px;
  overflow: hidden;
  backface-visibility: hidden;
`;

const Front = styled(Face)`
  display: grid;
  grid-template-rows: 1fr auto;
`;

const Back = styled(Face)`
  transform: rotateY(180deg);
  background: linear-gradient(
    180deg,
    rgba(15, 124, 143, 0.8),
    rgba(5, 24, 32, 0.98)
  );
  border: 1px solid rgba(15, 124, 143, 0.9);
  padding: 14px;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 8px;
  pointer-events: none;
`;

/** --- wspólne img --- */
const Img = styled.img<{ $objectPosition?: string }>`
  width: 100%;
  height: 275px;
  object-fit: cover;
  object-position: ${({ $objectPosition }) => $objectPosition ?? "center"};
  display: block;
  filter: saturate(0.9) contrast(1.05);
`;

const InfoFront = styled.div`
  padding: 12px 14px;
  border-top: 2px solid #0f7c8f;
  background: rgba(0, 0, 0, 0.32);
  color: #fff;
`;

const TitleText = styled.div`
  font-weight: 700;
  color: #fff;
`;

const RoleText = styled.div`
  opacity: 0.9;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.88);
`;

const BackTitle = styled.div`
  font-weight: 800;
  font-size: 1.05rem;
  color: #fff;
`;

const BackText = styled.p<{ $compact?: boolean }>`
  margin: 0;
  opacity: 0.95;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.95);

  /* długie bio: mniejszy tekst w wąskich kartach (układ 4 kolumn) */
  @media (min-width: 1001px) {
    ${({ $compact }) =>
      $compact &&
      "font-size: clamp(11px, 1.14vw, 12.75px); line-height: 1.3;"}
  }
`;

/** --- Mobile simple card --- */
const MobileCard = styled.div`
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.teal};
  box-shadow: none;
  background: radial-gradient(
    160% 160% at 50% 0%,
    rgba(15, 124, 143, 0.45),
    rgba(5, 15, 25, 0.98)
  );
  display: flex;
  flex-direction: column;
`;

const MobileImgWrap = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
`;

const MobileImg = styled.img<{ $objectPosition?: string }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ $objectPosition }) => $objectPosition ?? "center"};
  display: block;
  filter: saturate(0.9) contrast(1.05);
`;

const MobileBody = styled.div`
  padding: 12px 14px 14px;
`;

const MobileName = styled.div`
  font-weight: 700;
  color: #fff;
`;

const MobileRole = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 4px;
`;

const MobileBio = styled.p`
  margin: 8px 0 0;
  font-size: 0.9rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.9);
`;
const Lead = styled.p`
  margin: 0 0 26px;
  opacity: 0.9;
  font-size: clamp(16px, 2.2vw, 20px);
  margin-top: 12px;
`;

/* dane trenerów w zadanej kolejności */
const data: Coach[] = [
  {
    name: "Olaf - założyciel Sharks",
    role: "Koszykówka",
    photo: PortraitOlaf,
    bio: "Hej, jestem Olaf - jestem tenerem II klasy żeglarstwa, absolwentem AWFiS Gdańsk. Posiadam trenerską kategorię A i ponad 16-letnie doświadczenie w pracy z dziećmi na boisku. Moi wychowankowie to między innymi: reprezentaci kadry pomorze, kadry polski, mistrzowie i wicemistrzowie Polski.",
  },
  {
    name: "Iwo",
    role: "Koszykówka",
    photo: PortraitIwo,
    bio: "Cześć, jestem Iwo - trener i starszy brat w Sharks. Mam na koncie 2 złote medale w młodzieżowych mistrzostwach Polski. Doświadczenie z regularnych występów na krajowej scenie dziś przekładam na treningi z zawodnikami.",
  },
  {
    name: "Sandra",
    role: "Siatkówka",
    photo: PortraitSandra,
    bio: "Siema, tutaj Sandra. Jako była zawodniczka z 12-letnim stażem na ataku, w Sharks od 2021 roku stawiam na profesjonalizm i realne efekty. Obserwowanie uśmiechów i wewnętrznej satysfakcji u moich podopiecznych jest dla mnie największą motywacją i spełnieniem w tej pracy.",
  },
  {
    name: "Tomek",
    role: "Koszykówka, piłka nożna",
    photo: PortraitTomek,
    bio: "Cześć, jestem Tomek - W Sharks Gdynia jestem trenerem zarówno koszykówki jak i piłki nożnej. Koszykówką zajmuje się od 6 lat. Piłką nożną już 11, podczas których trenowałem pod czujnym okiem trenerów w klubie Arka Gdynia.",
  },
  {
    name: "Antek",
    role: "Koszykówka",
    photo: PortraitAntek,
    crop: {
      desktop: "center center",
      mobile: "center 40%",
    },
    bio: "Hej, jestem Antek - jestem studentem Sportu na AWFiS Gdańsk i trenerem koszykówki w Gdynia Sharks. Zajmuję się koszykówką od 3 lat i jestem wychowankiem naszego klubu.",
  },
  {
    name: "Adam",
    role: "Koszykówka",
    photo: PortraitAdam,
    crop: {
      desktop: "center bottom",
      mobile: "center 50%",
    },
    bio: "Cześć, jestem Adam - trener koszykówki oraz trener przygotowania motorycznego. Jako trener pracowałem m.in. w Treflu Sopot. Sam również mam za sobą grę na wysokim poziomie - reprezentowałem Polskę na MŚ w koszykówce 3x3 w Jakarcie. Dziś wykorzystuję to doświadczenie, żeby pomagać młodym zawodnikom rozwijać się zarówno na boisku, jak i poza nim.",
  },
  {
    name: "Zuza",
    role: "Siatkówka",
    photo: PortraitZuza,
    bio: "Hej, z tej strony Zuza. Jestem trenerką pięknego sportu, jakim jest siatkówka. Z Siatkówką jestem związana od 6. roku życia. Teraz swoją wiedzę, doświadczenia i umiejętności z radością przekazuje najmłodszym Sharksom.",
  },
  {
    name: "Łukasz",
    role: "Koszykówka",
    photo: PortraitLukasz,
    crop: {
      desktop: "center bottom",
      mobile: "center 0%",
    },
    bio: "Siema - jestem Łukasz. W pracy z młodzieżą skupiam się na radości z basketu połączonej z etyką pracy. Każdy trening to dla mnie okazja, by pokazać zawodnikom, że granice ich możliwości są znacznie dalej, niż im się wydaje.",
  },
  {
    name: "Mateusz",
    role: "Siatkówka",
    photo: PortraitMichal,
    bio: "Hejka, jestem Mateusz – Trener Piłki Siatkowej PZPS nr licencji 1971/2025. Z siatkówką związany od 2002 roku. W pracy z młodzieżą największą radość sprawia mi ich rozwój oraz obserwowanie rosnącego zaangażowania.",
  },
  {
    name: "Martyna",
    role: "Siatkówka",
    photo: PortraitMartyna,
    crop: {
      desktop: "center 18%",
      mobile: "center 10%",
    },
    bio: "Hej! jestem Martyna i z siatkówką jestem związana od 8 roku życia, a doświadczenie które przez ten czas zdobyłam staram się jak najlepiej przekazywać swoim zawodnikom. W swojej pracy uwielbiam to, że mogę dzielić się swoją pasją, obserwować rozwój swoich zawodników i cieszyć się z nimi z każdego sukcesu.",
  },
  {
    name: "Gosia",
    role: "Koszykówka",
    photo: PortraitGosia,
    crop: {
      desktop: "center top",
      mobile: "center top",
    },
    bio: "Cześć, jestem Gosia – była zawodniczka amerykańskiej ligi NCAA Division I i Division II oraz wychowanka GTK Gdynia. W swojej koszykarskiej karierze występowałam na szczeblu wojewódzkim, krajowym oraz międzynarodowym, zdobywając m.in. medale na Mistrzostwach Polski oraz złoto na Ogólnopolskiej Olimpiadzie Młodzieży. W Stanach Zjednoczonych rywalizowałam na parkietach jednych z najlepszych konferencji w kraju. Teraz wracam do Gdyni, aby dzielić się moją koszykarską wiedzą i doświadczeniem z Wami.",
  },
];

/* Desktop / tablet flip card */
function CoachCardDesktop({ coach }: { coach: Coach }) {
  const [flipped, setFlipped] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setFlipped(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setFlipped(false), 100);
  };

  return (
    <CardWrap>
      <CardInner
        flipped={flipped}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`${coach.name} – więcej informacji`}
      >
        <Front>
          <Img
            src={coach.photo}
            alt={coach.name}
            $objectPosition={coach.crop?.desktop ?? "center"}
          />
          <InfoFront>
            <TitleText>{coach.name}</TitleText>
            <RoleText>{coach.role}</RoleText>
          </InfoFront>
        </Front>

        <Back>
          <BackTitle>
            {coach.name} — {coach.role}
          </BackTitle>
          <BackText $compact={coach.bio.length > 400}>{coach.bio}</BackText>
        </Back>
      </CardInner>
    </CardWrap>
  );
}

/* Mobile simple card (no flip) */
function CoachCardMobile({ coach }: { coach: Coach }) {
  return (
    <MobileCard>
      <MobileImgWrap>
        <MobileImg
          src={coach.photo}
          alt={coach.name}
          $objectPosition={coach.crop?.mobile ?? "center"}
        />
      </MobileImgWrap>
      <MobileBody>
        <MobileName>{coach.name}</MobileName>
        <MobileRole>{coach.role}</MobileRole>
        <MobileBio>{coach.bio}</MobileBio>
      </MobileBody>
    </MobileCard>
  );
}

export default function Coaches() {
  return (
    <Wrap id="trenerzy">
      <Inner>
        <Badge>Trenerzy</Badge>
        <Lead>
          Opieka, wsparcie i zdrowy sport bez presji. <br />
          Poznaj trenerów, którzy budują rodzinę Sharks
        </Lead>

        {/* Desktop / tablet – flip cards w siatce */}
        <Grid>
          {data.map((c, i) => (
            <CoachCardDesktop coach={c} key={i} />
          ))}
        </Grid>

        {/* Mobile – prosta karuzela bez obracania */}
        <Carousel>
          {data.map((c, i) => (
            <CoachCardMobile coach={c} key={i} />
          ))}
        </Carousel>
      </Inner>
    </Wrap>
  );
}
