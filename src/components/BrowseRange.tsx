const cards = [
  {
    label: 'Dining',
    left: 128,
    image: '/images/range-dining.png',
    imageClass:
      'absolute left-0 top-[-31px] h-[521px] w-[782px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105',
    bg: 'bg-[#111111]',
    delay: '',
  },
  {
    label: 'Living',
    left: 529,
    image: '/images/range-living.png',
    imageClass:
      'absolute left-[-381px] top-[-14px] h-[508px] w-[763px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105',
    bg: 'bg-bg-light',
    delay: 'reveal-delay-1',
  },
  {
    label: 'Bedroom',
    left: 930,
    image: '/images/range-bedroom.png',
    imageClass:
      'absolute left-[-88px] top-0 h-[480px] w-[721px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105',
    bg: 'bg-[#F4F4F4]',
    delay: 'reveal-delay-2',
  },
]

export default function BrowseRange() {
  return (
    <section className="w-full bg-bg-page">
      <div className="relative mx-auto h-[798px] max-w-[1440px]">
        <h2 className="reveal absolute top-[60px] w-full text-center text-[32px] font-bold leading-[39px] text-text-dark">
          Browse The Range
        </h2>
        <p className="reveal reveal-delay-1 absolute top-[119px] w-full text-center text-[20px] font-normal leading-[30px] text-text-gray">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        {cards.map((card) => (
          <div
            key={card.label}
            className={`reveal ${card.delay} group absolute top-[199px] w-[381px] cursor-pointer`}
            style={{ left: card.left }}
          >
            <div
              className={`relative h-[480px] w-[381px] overflow-hidden rounded-[10px] transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-black/20 ${card.bg}`}
            >
              <img src={card.image} alt={card.label} className={card.imageClass} />
            </div>
            <h3 className="mt-[30px] text-center text-[24px] font-semibold leading-[29px] text-text-dark transition-colors duration-300 group-hover:text-primary">
              {card.label}
            </h3>
          </div>
        ))}
      </div>
      <div className="h-px w-full bg-divider" />
    </section>
  )
}
