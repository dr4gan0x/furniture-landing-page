export default function Hero() {
  return (
    <section className="relative h-[749px] w-full overflow-hidden">
      <img
        src="/images/hero-bg.png"
        alt="Scandinavian interior with wall decal background"
        className="absolute inset-0 h-full w-full object-cover object-[center_67.6%]"
      />
      <div className="relative mx-auto h-full max-w-[1440px]">
        <div className="fade-in-up absolute left-[707px] top-[155px] h-[443px] w-[643px] rounded-[10px] bg-hero-card">
          <div className="absolute left-[39px] top-[37px] w-[559px]">
            <p className="fade-in-up fade-delay-1 text-[16px] font-semibold leading-none tracking-[0.1875em] text-text-dark">
              New Arrival
            </p>
            <h1 className="fade-in-up fade-delay-2 mt-[24px] text-[52px] font-bold leading-[65px] text-primary">
              Discover Our
              <br />
              New Collection
            </h1>
            <p className="fade-in-up fade-delay-3 mt-[20px] w-[546px] text-[18px] font-medium leading-[39px] text-text-dark">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
            </p>
            <div className="fade-in-up fade-delay-4">
              <button
                type="button"
                className="mt-[30px] block rounded-[50px] bg-primary px-[72px] py-[25px] text-[16px] font-bold uppercase leading-none text-white transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#076A9F] hover:shadow-xl hover:shadow-primary/25 active:translate-y-0"
              >
                BUY Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
