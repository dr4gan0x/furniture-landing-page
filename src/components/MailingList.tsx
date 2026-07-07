export default function MailingList() {
  return (
    <section className="w-full bg-bg-light">
      <div className="relative mx-auto h-[363px] max-w-[1440px]">
        <h2 className="reveal absolute top-[60px] w-full text-center text-[32px] font-bold leading-[42px] text-text-dark">
          Join Our Mailing List
        </h2>
        <p className="reveal reveal-delay-1 absolute left-[463px] top-[112px] w-[514px] text-center text-[20px] font-normal leading-[39px] text-text-gray">
          Sign up to receive inspiration, product updates, and special offers
          from our team.
        </p>
        <form
          className="reveal reveal-delay-2 absolute left-[477px] top-[233px] h-[70px] w-[486px]"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="example@gmail.com"
            className="h-full w-full rounded-[3px] border border-primary bg-white pl-[25px] pr-[165px] text-[16px] font-normal text-navy outline-none transition-shadow duration-300 placeholder:text-navy/30 focus:shadow-lg focus:shadow-primary/15 focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="submit"
            className="absolute right-0 top-0 h-[70px] w-[153px] rounded-[3px] border border-navy bg-primary text-[16px] font-bold text-white transition-all duration-300 hover:bg-[#076A9F] hover:shadow-lg hover:shadow-primary/25 active:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  )
}
