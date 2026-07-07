export default function InspirationCollection() {
  return (
    <section className="w-full bg-bg-page">
      <div className="relative mx-auto h-[731px] max-w-[1440px]">
        <h2 className="reveal absolute top-[60px] w-full text-center text-[32px] font-bold leading-[39px] text-text-dark">
          Inspiration Collection
        </h2>
        <p className="reveal reveal-delay-1 absolute top-[119px] w-full text-center text-[20px] font-normal leading-[30px] text-text-gray">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="absolute left-[147px] top-[199px] h-[472px] w-[1145px]">
          {/* Card 1 */}
          <div className="reveal group absolute left-0 top-[38px] h-[434px] w-[355px] cursor-pointer overflow-hidden rounded-tl-[70px] bg-[#C4C4C4] transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/20">
            <img
              src="/images/living-room-blue-sofa.png"
              alt="Empty living room with blue sofa, plants and table"
              className="absolute left-[-870px] top-[-373px] h-[910px] w-[1618px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {/* Card 2 */}
          <div className="reveal reveal-delay-1 group absolute left-[395px] top-0 h-[434px] w-[355px] cursor-pointer overflow-hidden bg-[#C4C4C4] transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/20">
            <img
              src="/images/hero-bg.png"
              alt="Scandinavian interior mockup with wall decal background"
              className="absolute left-[-503px] top-[-310px] h-[795px] w-[1136px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {/* Card 3 */}
          <div className="reveal reveal-delay-2 group absolute left-[790px] top-[38px] h-[434px] w-[355px] cursor-pointer overflow-hidden rounded-br-[70px] bg-[#C4C4C4] transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/20">
            <img
              src="/images/yellow-armchair.png"
              alt="Interior with yellow armchair on empty gray wall background"
              className="absolute left-[-559px] top-[-185px] h-[805px] w-[1431px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src="/images/light-lamp.png"
              alt="Light lamp on white wall"
              className="absolute left-[123px] top-0 h-[291px] w-[109px] max-w-none object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
