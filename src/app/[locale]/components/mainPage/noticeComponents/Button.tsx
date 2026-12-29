"use client"
import { redirect } from '@/i18n/routing';
import { useTranslations, useLocale } from "next-intl";

export default function ButtonNotice() {
    const t = useTranslations("noticePage");
    const locale = useLocale();

    return(
        <div className="w-full flex justify-end mt-6 h-fit ">
            <button
                className="bg-custom-dark-blue p-2 font-fredoka font-semibold text-xl rounded-lg mx-auto  lg:mr-32 "
                onClick={() => redirect({ href: "/notices", locale })}
            >
                {t("button")}
            </button>
        </div> 
    )
}