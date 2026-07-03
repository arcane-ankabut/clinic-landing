import { clinic, doctors, faq } from "./clinic";

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${clinic.url}#clinic`,
        name: clinic.name,
        url: clinic.url,
        telephone: clinic.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: clinic.address.street,
          addressLocality: clinic.address.city,
          postalCode: clinic.address.postalCode,
          addressCountry: clinic.address.country,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "20:00",
        },
        medicalSpecialty: ["Cardiovascular", "Neurologic", "Endocrine"],
      },
      ...doctors.map((d) => ({
        "@type": "Physician",
        name: d.name,
        medicalSpecialty: d.role,
        description: d.creds,
        image: d.photo,
        worksFor: { "@id": `${clinic.url}#clinic` },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
