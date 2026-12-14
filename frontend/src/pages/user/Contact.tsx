
import rideBg from "../../assets/bgimg1.png";
import ContactUs from "../../components/user/contact/ContactUs";
import UserComplaint from "../../components/user/contact/UserComplaint";

const Contact = () => {
  return (
    <section
      className="relative w-full min-h-[560px] pt-24 bg-cover bg-center bg-no-repeat px-4 py-16 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${rideBg})`,
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-white/70" />

      <ContactUs />

      <div className="relative mx-auto max-w-6xl">
        <UserComplaint />
      </div>
    </section>
  );
};

export default Contact;
