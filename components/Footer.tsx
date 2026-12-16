import CopyrightYear from "@/components/CopyrightYear";

export default function Footer() {
  return (
    <footer id="visit" className="border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-gold">
            Iya Calabar
          </h3>
          <p className="mt-3 text-sm text-white/60">
            Authentic Calabar dishes, cooked fresh every day.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Visit us</h4>
          <p className="mt-3 text-sm text-white/60">
            [Shop address here]
            <br />
            City, Abuja.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Opening hours</h4>
          <p className="mt-3 text-sm text-white/60">
            Mon to Sat: 9:00am to 8:00pm
            <br />
            Sunday: 12:00pm to 7:00pm
            <br />
            Whatsapp/Phone: +2348036444903
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-white/40">
                © <CopyrightYear /> Iya Calabar. All rights reserved.
      </p>
    </footer>
  );
}