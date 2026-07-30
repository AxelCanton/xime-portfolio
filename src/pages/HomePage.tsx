import ProjectList from "@components/ProjectList";
import Button from "@components/Button";
import { useLanguage } from "@lib/useLanguage";
import heroPhoto from "/images/shared/hero-photo-placeholder.png";
import heroEllipse from "/images/home/hero-ellipse.svg";
import downloadIcon from "/images/home/download-icon.svg";
import goIcon from "/images/home/go-icon.svg";
import star1 from "/images/home/star1.svg";
import aboutPhoto from "/images/home/about-photo.png";
import aboutPhotoMask from "/images/home/about-photo-mask.svg";
import rightDoodles from "/images/home/right-doodles.svg";
import leftDoodles from "/images/home/left-doodles.svg";

const BAND_ITEMS_REPEAT = 3;

const HomePage = () => {
  const { t } = useLanguage();

  const bandItems = Array.from({ length: BAND_ITEMS_REPEAT }).flatMap(
    (_, repeatIndex) =>
      t.band.map((label, i) => ({
        label,
        key: `${repeatIndex}-${i}`,
      })),
  );

  return (
    <div className="flex flex-col items-center bg-[#fffcf3]">
      {/* Hero */}
      <section className="relative w-full">
        <div className="flex items-center justify-between gap-8 px-16 pt-16 pb-24">
          <p className="w-[386px] shrink-0 text-[32px] leading-[42px] font-medium text-[#303030]">
            {t.hero.quote}
          </p>

          <div className="flex w-full max-w-[952px] flex-col items-center">
            <h1 className="text-center text-[64px] leading-tight font-semibold tracking-[-1.23px] text-[#1e1e1e] md:text-[82px]">
              <span>{t.hero.titleBefore} </span>
              <span className="text-[#ff7547]">{t.hero.titleName}</span>
              <span>
                ,<br />
                {t.hero.titleAfter}
              </span>
            </h1>

            <div className="relative mt-4 aspect-[952/636] w-full">
              <img
                src={heroEllipse}
                alt=""
                className="absolute top-1/2 left-1/2 h-[64%] w-[85%] -translate-x-1/2 -translate-y-1/2 object-contain"
              />
              <img
                src={heroPhoto}
                alt="Xime"
                className="absolute inset-0 size-full object-contain object-bottom"
              />
            </div>
          </div>

          <div className="flex w-[418px] pt-16 pb-16 pl-20 pr-20 shrink-0 items-start gap-16 rounded-2xl border border-[#d9d9d9] bg-white px-6 py-4 shadow-[0px_16px_16px_0px_rgba(12,12,13,0.1),0px_4px_2px_0px_rgba(12,12,13,0.05)]">
            <div className="flex items-center justify-center">
              <span className="size-[18px] rounded-full bg-[#14ae5c]" />
            </div>
            <div className="flex w-[336px] flex-col items-start">
              <p className="text-2xl font-medium text-[#1e1e1e]">
                {t.hero.available}
              </p>
              <p className="text-lg font-normal text-[#757575]">
                {t.hero.availableSubtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-24 left-1/2 flex w-[360px] -translate-x-1/2 items-center gap-2.5 overflow-clip rounded-[50px] bg-white/10 p-2.5">
          <Button
            href="/projects"
            variant="primary"
            className="w-[165px]"
            icon={<img src={goIcon} alt="" className="size-6" />}
          >
            {t.hero.projectsButton}
          </Button>
          <Button
            href="/cv.pdf"
            variant="outline"
            className="flex-1"
            icon={<img src={downloadIcon} alt="" className="size-6" />}
          >
            {t.hero.cvButton}
          </Button>
        </div>
      </section>

      {/* Band ticker */}
        <div className="animate-band-scroll bg-[#2c2c2c] top-1/2 left-0 flex w-[300%] -translate-y-1/2 -rotate-2 items-center gap-4 whitespace-nowrap">
          {bandItems.map(({ label, key }) => (
            <span
              key={key}
              className="flex items-center gap-4 text-[48px] font-normal tracking-[-0.72px] text-[#f3f3f3]"
            >
              {label}
              <img
                src={star1}
                alt=""
                className="size-[34px]"
              />
            </span>
          ))}
        </div>

      {/* Projects */}
      <section className="flex w-full flex-col items-start gap-12 px-16 py-32">
        <h2 className="text-[48px] font-bold text-[#2c2c2c]">
          {t.projects.titleBefore}{" "}
          <span className="text-[#ff7547]">{t.projects.titleAfter}</span>
        </h2>

        <ProjectList />
      </section>

      {/* About / CTA */}
      <section className="flex w-full items-center justify-center px-16">
        <div className="flex w-full flex-1 items-center justify-center gap-16 rounded-[35px] bg-[#2c2c2c]/[0.08] py-16">
          <div className="relative h-[397px] w-[346px] shrink-0">
            <img
              src={aboutPhotoMask}
              alt=""
              className="absolute top-[50px] left-0 size-[346px]"
            />
            <img
              src={aboutPhoto}
              alt="Xime"
              className="absolute top-0 left-0 h-full w-auto max-w-none object-contain"
            />
          </div>

          <div className="flex w-full max-w-[682px] flex-col gap-8">
            <p className="text-[48px] leading-[1.36] font-bold tracking-[-0.72px]">
              <span className="text-[#ff7547]">{t.about.role}</span>{" "}
              <span className="text-[#1e1e1e]">
                {t.about.textBefore}{" "}
                <span className="text-[#ff7547]">
                  {t.about.textLocation}
                </span>
                , {t.about.textAfter}
              </span>
            </p>

            <div className="flex w-[360px] items-center gap-2.5 overflow-clip rounded-[50px] bg-[#2c2c2c] p-2.5">
              <Button
                href="/projects"
                variant="primary"
                className="w-[165px]"
                icon={<img src={goIcon} alt="" className="size-6" />}
              >
                {t.hero.projectsButton}
              </Button>
              <Button
                href="/cv.pdf"
                variant="outline"
                className="flex-1"
                icon={<img src={downloadIcon} alt="" className="size-6" />}
              >
                {t.hero.cvButton}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Connect */}
      <section className="relative flex h-[500px] w-full items-center justify-center">
        <img
          src={leftDoodles}
          alt=""
          className="absolute top-1/2 left-[calc(50%-586px)] w-[450px] -translate-y-1/2"
        />
        <img
          src={rightDoodles}
          alt=""
          className="absolute top-1/2 left-[calc(50%+220px)] w-[329px] -translate-y-1/2"
        />

        <div className="flex flex-col items-center gap-8">
          <p className="text-center text-[48px] font-bold text-[#1e1e1e]">
            {t.connect.title}
          </p>
          <Button
            href="/contact"
            variant="primary"
            icon={<img src={goIcon} alt="" className="size-6" />}
          >
            {t.connect.button}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
