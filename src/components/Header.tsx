const navItems = [
  { label: 'Home', left: 753 },
  { label: 'Services', left: 871 },
  { label: 'Doctors', left: 1001 },
  { label: 'Products', left: 1128 },
  { label: 'Gallery', left: 1260 },
]

export default function Header() {
  return (
    <header className="w-full bg-white">
      <div className="relative mx-auto h-[122px] max-w-[1440px]">
        <a
          href="#"
          className="absolute left-[120px] top-[43px] text-[34px] font-bold leading-none text-primary transition-opacity duration-300 hover:opacity-80"
        >
          Furniture
        </a>
        <nav>
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="group absolute top-[57px] text-[14px] font-semibold leading-none text-text-dark transition-colors duration-300 hover:text-primary"
              style={{ left: item.left }}
            >
              {item.label}
              <span className="absolute -bottom-[8px] left-0 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
