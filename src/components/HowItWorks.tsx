const steps = [
  {
    number: '1.',
    title: 'Purchase Securely',
    left: 128,
    image: '/images/how-purchase.png',
    imageAlt:
      'Man paying with credit card online while making orders via mobile internet',
    imageClass:
      'absolute left-[-52px] top-0 h-[409px] w-[613px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105',
    delay: '',
  },
  {
    number: '2.',
    title: 'Ships From Warehouse',
    left: 529,
    image: '/images/how-ships.png',
    imageAlt: 'Packages shipping from warehouse',
    imageClass:
      'absolute left-[-287px] top-[-30px] h-[459px] w-[688px] max-w-none object-cover transition-transform duration-700 group-hover:scale-105',
    delay: 'reveal-delay-1',
  },
  {
    number: '3.',
    title: 'Style Your Room',
    left: 930,
    image: '/images/living-room-blue-sofa.png',
    imageAlt:
      'Empty living room with blue sofa, plants and table on white wall background',
    imageClass:
      'absolute left-[-287px] top-[-170px] h-[739px] w-[1314px] max-w-none -scale-x-100 object-cover transition-transform duration-700 group-hover:-scale-x-105 group-hover:scale-y-105',
    delay: 'reveal-delay-2',
  },
]

export default function HowItWorks() {
  return (
    <section className="w-full bg-bg-page">
      <div className="relative mx-auto h-[964px] max-w-[1440px]">
        <h2 className="reveal absolute top-[60px] w-full text-center text-[32px] font-bold leading-[39px] text-text-dark">
          How It Works
        </h2>
        <p className="reveal reveal-delay-1 absolute top-[119px] w-full text-center text-[20px] font-normal leading-[30px] text-text-gray">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        {steps.map((step) => (
          <div
            key={step.number}
            className={`reveal ${step.delay} group absolute top-[199px] w-[381px] cursor-default`}
            style={{ left: step.left }}
          >
            <div className="relative h-[445px] w-[381px]">
              <div className="absolute left-0 top-0 h-[400px] w-[381px] overflow-hidden rounded-[10px] bg-bg-light transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-black/20">
                <img src={step.image} alt={step.imageAlt} className={step.imageClass} />
              </div>
              <div className="absolute left-[145px] top-[355px] h-[90px] w-[90px] rounded-full bg-bg-page transition-transform duration-300 group-hover:scale-110">
                <div className="absolute left-[15px] top-[15px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#111111] transition-colors duration-300 group-hover:bg-primary">
                  <span className="text-[24px] font-bold text-white">
                    {step.number}
                  </span>
                </div>
              </div>
            </div>
            <h3 className="mt-[30px] text-center text-[24px] font-bold leading-[29px] text-text-dark transition-colors duration-300 group-hover:text-primary">
              {step.title}
            </h3>
            <p className="mt-[10px] text-center text-[18px] font-normal leading-[28px] text-text-gray">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
