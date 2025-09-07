// import ContactHeader from "@/components/ContactHeader";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-10">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* <ContactHeader /> */}

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
