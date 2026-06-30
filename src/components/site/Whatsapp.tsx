export function WhatsappFab() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/27622397970?text=Hello%2045%20Angels%2C%20I%27d%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp 45 Angels"
        className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 hover:scale-105 transition-transform"
      >
        <i className="fa-brands fa-whatsapp text-2xl" aria-hidden="true" />
      </a>
      <a
        href="tel:+27622397970"
        aria-label="Call 45 Angels"
        className="grid size-14 place-items-center rounded-full bg-[#C7A36A] text-white shadow-xl shadow-black/20 hover:scale-105 transition-transform"
      >
        <i className="fa-solid fa-phone text-xl" aria-hidden="true" />
      </a>
    </div>
  );
}
