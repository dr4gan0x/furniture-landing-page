const features = [
  {
    title: 'Free Delivery',
    icon: '/images/icon-delivery.svg',
    iconClass: 'absolute left-0 top-[3px] h-[50px] w-[84px]',
    left: 120,
    width: 337,
    textLeft: 111,
    delay: '',
  },
  {
    title: 'Support 24/7',
    icon: '/images/icon-support.svg',
    iconClass: 'absolute left-0 top-[4px] h-[49px] w-[60px]',
    left: 582,
    width: 313,
    textLeft: 87,
    delay: 'reveal-delay-1',
  },
  {
    title: '100% Authentic',
    icon: '/images/icon-shield.png',
    iconClass: 'absolute left-0 top-0 h-[55px] w-[55px]',
    left: 1026,
    width: 314,
    textLeft: 87,
    delay: 'reveal-delay-2',
  },
]

export default function Features() {
  return (
    <section className="w-full bg-bg-light">
      <div className="relative mx-auto h-[150px] max-w-[1440px]">
        {features.map((feature) => (
          <div
            key={feature.title}
            className={`reveal ${feature.delay} group absolute top-[46px] h-[55px] cursor-default`}
            style={{ left: feature.left, width: feature.width }}
          >
            <img
              src={feature.icon}
              alt={`${feature.title} icon`}
              className={`${feature.iconClass} transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110`}
            />
            <div
              className="absolute top-0 w-[226px]"
              style={{ left: feature.textLeft }}
            >
              <h3 className="text-[24px] font-semibold leading-[29px] text-text-dark transition-colors duration-300 group-hover:text-primary">
                {feature.title}
              </h3>
              <p className="mt-[6px] text-[16px] font-normal leading-[20px] text-text-dark">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
