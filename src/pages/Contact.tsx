import { useTranslation } from "react-i18next";
import ContactForm from "../components/forms/ContactForm";
import BranchList from "../components/common/BranchList";
import SocialLinks from "../components/common/SocialLinks";

export default function Contact() {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("contact.title")}</h1>
      <p className="muted">{t("contact.subtitle")}</p>

      <div className="contact-grid">
        <ContactForm />
        <div>
          <BranchList />
          <h3 className="follow">{t("contact.follow")}</h3>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}