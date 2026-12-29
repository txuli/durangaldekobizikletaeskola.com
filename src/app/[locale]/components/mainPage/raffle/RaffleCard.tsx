"use client";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

const NAVBAR_HEIGHT = 96;

export default function RaffleCard() {
    const t = useTranslations("homePage");
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.location.hash !== "#premios") return;
        const card = cardRef.current;
        if (!card) return;

        let stopped = false;
        let raf = 0;
        let timeout = 0;
        // Re-scroll every frame while content above (notices) loads and shifts the card.
        const center = () => {
            if (stopped) return;
            const rect = card.getBoundingClientRect();
            const visibleCenter = NAVBAR_HEIGHT + (window.innerHeight - NAVBAR_HEIGHT) / 2;
            const delta = rect.top + rect.height / 2 - visibleCenter;
            if (Math.abs(delta) > 1) window.scrollBy(0, delta);
            raf = requestAnimationFrame(center);
        };
        const stop = () => {
            if (stopped) return;
            stopped = true;
            cancelAnimationFrame(raf);
            window.removeEventListener("wheel", stop);
            window.removeEventListener("touchstart", stop);
            window.removeEventListener("keydown", stop);
            window.removeEventListener("pointerdown", stop);
            window.clearTimeout(timeout);
        };
        window.addEventListener("wheel", stop, { passive: true });
        window.addEventListener("touchstart", stop, { passive: true });
        window.addEventListener("keydown", stop);
        window.addEventListener("pointerdown", stop);
        timeout = window.setTimeout(stop, 4000);
        center();
        return stop;
    }, []);

    return (
        <div ref={cardRef} id="premios" className="mx-auto my-10 w-[90%] max-w-2xl scroll-mt-24">
            <div className="rounded-2xl bg-linear-to-br from-custom-dark-blue to-customblue p-6 text-center font-fredoka shadow-lg sm:p-8">
                <h3 className="text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl"> {t("Raffle")}</h3>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-custom-puntagalea-orange" />
                <div className="mt-6 grid grid-cols-2 gap-3 text-lg text-white sm:grid-cols-5 sm:text-xl">
                    <p className="flex flex-col rounded-lg bg-white/10 px-2 py-3"><span className="text-sm opacity-80">{t("1")}</span><b>613</b></p>
                    <p className="flex flex-col rounded-lg bg-white/10 px-2 py-3"><span className="text-sm opacity-80">{t("2")}</span><b>220</b></p>
                    <p className="flex flex-col rounded-lg bg-white/10 px-2 py-3"><span className="text-sm opacity-80">{t("3")}</span><b>2431</b></p>
                    <p className="flex flex-col rounded-lg bg-white/10 px-2 py-3"><span className="text-sm opacity-80">{t("4")}</span><b>2259</b></p>
                    <p className="col-span-2 flex flex-col rounded-lg bg-white/10 px-2 py-3 sm:col-span-1"><span className="text-sm opacity-80">{t("5")}</span><b>828</b></p>
                </div>
            </div>
        </div>
    );
}
