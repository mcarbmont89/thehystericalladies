/** Contact form styled like the original: dark rounded card, outlined fields, red pill button. */
export default function OriginalContactForm({ idPrefix = 'contact' }: { idPrefix?: string }) {
  const field = 'w-full h-[50px] px-4 bg-transparent border border-white/80 rounded-[8px] text-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white'
  const label = 'block text-left text-[14px] text-white mb-[6px]'
  return (
    <form action="mailto:manager@hystericalladies.net" method="post" encType="text/plain"
      className="w-full max-w-[606px] bg-[#080808] rounded-[16px] px-[30px] pt-[30px] pb-[30px] text-left">
      <label className={label} htmlFor={`${idPrefix}-name`}>Votre Nom</label>
      <input id={`${idPrefix}-name`} name="nom" type="text" placeholder="Nom" className={field} />

      <label className={`${label} mt-[22px]`} htmlFor={`${idPrefix}-email`}>Votre mail*</label>
      <input id={`${idPrefix}-email`} name="mail" type="email" required placeholder="example@email.com" className={field} />

      <label className={`${label} mt-[22px]`} htmlFor={`${idPrefix}-message`}>Votre message ici*</label>
      <textarea id={`${idPrefix}-message`} name="message" required placeholder="Votre message..."
        className={`${field} h-[94px] py-3 resize-y`} />

      <div className="mt-[24px] flex justify-center">
        <button type="submit"
          className="w-[266px] h-[52px] rounded-full bg-accent text-white text-[16px] hover:brightness-110 transition">
          Envoyer votre message
        </button>
      </div>
    </form>
  )
}
