const igImages = [
  {
    src: '/images/ig-1.png',
    left: 543,
    imageClass:
      'absolute left-[-56px] top-[-92px] h-[301px] w-[535px] max-w-none object-cover transition-transform duration-700 group-hover:scale-110',
  },
  {
    src: '/images/ig-2.png',
    left: 739,
    imageClass:
      'absolute left-[-109px] top-[-4px] h-[227px] w-[341px] max-w-none object-cover transition-transform duration-700 group-hover:scale-110',
  },
  {
    src: '/images/ig-3.png',
    left: 935,
    imageClass:
      'absolute left-[-158px] top-[-18px] h-[230px] w-[345px] max-w-none object-cover transition-transform duration-700 group-hover:scale-110',
  },
  {
    src: '/images/ig-4.png',
    left: 1131,
    imageClass:
      'absolute left-[-21px] top-[-19px] h-[223px] w-[338px] max-w-none object-cover transition-transform duration-700 group-hover:scale-110',
  },
]

export default function Footer() {
  return (
    <footer className="w-full bg-footer-bg">
      <div className="relative mx-auto h-[386px] max-w-[1440px]">
        <h3 className="absolute left-[120px] top-[49px] text-[24px] font-bold leading-[29px] text-white">
          Beauty Care
        </h3>
        <p className="absolute left-[120px] top-[112px] w-[400px] text-[16px] font-normal leading-[35px] text-white">
          Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
          enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        <h3 className="absolute left-[543px] top-[60px] text-[24px] font-bold leading-[29px] text-white">
          Instagram Shop
        </h3>
        {igImages.map((item, index) => (
          <a
            key={item.src}
            href="#"
            className="group absolute top-[112px] block h-[185px] w-[175px] overflow-hidden rounded-[2px] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40"
            style={{ left: item.left }}
          >
            <img
              src={item.src}
              alt={`Instagram post ${index + 1}`}
              className={item.imageClass}
            />
          </a>
        ))}
        <h3 className="absolute left-[120px] top-[230px] text-[24px] font-bold leading-[29px] text-white">
          Follow Us
        </h3>
      </div>
    </footer>
  )
}
