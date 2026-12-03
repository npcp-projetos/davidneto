import Form from "../components/form";
import { useLanguage } from "../context/LanguageContext";
import imagem_form from "../assets/images/imagem_forms.webp";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="w-full bg-secundary flex flex-col lg:flex-row items-stretch overflow-hidden"
    >
      <div className="hidden lg:block lg:w-1/2 relative shrink-0 overflow-hidden">
        <img
          className="absolute inset-0 block w-full h-full object-cover object-center"
          src={imagem_form}
          alt="David Neto"
        />
      </div>
      <div className="flex flex-col justify-center w-full lg:flex-1 px-6 py-12 md:px-12 lg:py-14 lg:pl-8 lg:pr-16">
        <div className="w-full mb-6">
          <h2 className="text-primary text-4xl sm:text-5xl lg:text-[54px] xl:text-6xl leading-tight lg:leading-16 anton-regular uppercase">
            {t.contact.titlePrefix} <span className="text-terciary">{t.contact.titleHighlight}</span>
          </h2>
          <p className="text-primary font-inter text-sm sm:text-base mt-3">
            {t.contact.subtitlePrefix} <b>{t.contact.subtitleBold}</b>
          </p>
        </div>
        <Form />
      </div>
    </section>
  );
}
