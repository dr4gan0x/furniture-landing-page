export default function BeautifySpace() {
  return (
    <section className="w-full bg-bg-light">
      <div className="relative mx-auto h-[874px] max-w-[1440px] overflow-hidden">
        <div className="absolute left-[161px] top-[295px] w-[514px]">
          <h2 className="reveal text-[32px] font-bold leading-[39px] text-text-dark">
            Beautify Your Space
          </h2>
          <p className="reveal reveal-delay-1 mt-[20px] text-[20px] font-normal leading-[39px] text-text-gray">
            Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className="reveal reveal-delay-2">
            <button
              type="button"
              className="mt-[30px] block rounded-[50px] bg-primary px-[57px] py-[24px] text-[16px] font-bold uppercase leading-none text-white transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#076A9F] hover:shadow-xl hover:shadow-primary/25 active:translate-y-0"
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="absolute left-[933px] top-[249px] h-[374px] w-[372px] rounded-full bg-circle-green" />
        <div className="group absolute left-[737px] top-[60px] h-[754px] w-[500px] overflow-hidden rounded-[60px_10px_60px_10px] bg-[#C4C4C4] shadow-none transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/20">
          <img
            src="/images/beautify-room.png"
            alt="Beautiful furnished room interior"
            className="absolute left-[-258px] top-0 h-[788px] w-[1183px] max-w-none -scale-x-100 object-cover"
          />
        </div>
      </div>
    </section>
  )
}
