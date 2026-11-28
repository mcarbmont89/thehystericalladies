import { FORM, type Lang } from '@/i18n/site'
/** Contact form styled like the original: dark rounded card, outlined fields, red pill button. */

export default function OriginalContactForm({ lang, idPrefix = 'contact' }: { lang: Lang; idPrefix?: string }) {
  const t = FORM[lang]
  const field = 'w-full h-[50px] px-4 bg-transparent border border-white/80 rounded-[8px] text-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white'
  const label = 'block text-left text-[14px] text-white mb-[6px]'
  return (
    <form action="mailto:manager@hystericalladies.net" method="post" encType="text/plain"
      className="w-full max-w-[606px] bg-[#080808] rounded-[16px] px-[30px] pt-[30px] pb-[30px] text-left">
      <label className={label} htmlFor={`${idPrefix}-name`}>{t.name[0]}</label>
      <input id={`${idPrefix}-name`} name="name" type="text" placeholder={t.name[1]} className={field} />

      <label className={`${label} mt-[22px]`} htmlFor={`${idPrefix}-email`}>{t.email[0]}</label>
      <input id={`${idPrefix}-email`} name="email" type="email" required placeholder={t.email[1]} className={field} />

      <label className={`${label} mt-[22px]`} htmlFor={`${idPrefix}-message`}>{t.message[0]}</label>
      <textarea id={`${idPrefix}-message`} name="message" required placeholder={t.message[1]}
        className={`${field} h-[94px] py-3 resize-y`} />

      <div className="mt-[24px] flex justify-center">
        <button type="submit"
          className="w-[266px] h-[52px] rounded-full bg-accent text-white text-[16px] hover:brightness-110 transition">
          {t.send}
        </button>
      </div>
    </form>
  )
}
