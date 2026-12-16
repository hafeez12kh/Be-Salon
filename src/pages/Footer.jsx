
import { footerText } from "../constants/text";
{/*
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";*/}
function Footer() {

 {/*const socialIcons = {
  Instagram: FaInstagram,
  Facebook: FaFacebook,
  LinkedIn: FaLinkedin,
};*/}
  return (
    <footer>

      {/* Space between CTA and Footer */}
      <div className="h-20 bg-[#FAF8F6]" />

      {/* Main Footer */}
      <section className="bg-[#191817] px-6 py-16 text-white">

        <div className="mx-auto max-w-5xl">

          {/* Footer Columns */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">

            {footerText.columns.map((column) => (
              <div key={column.title}>

                <h3 className="mb-4 font-heading text-sm font-semibold">
                  {column.title}
                </h3>

                <ul className="space-y-3 text-sm text-gray-400">

                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

          {/* Bottom Footer */}
          <div className="mt-12 border-t border-gray-700 pt-8">

            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

              {/* Logo */}
              <div className="flex items-center gap-2">

                <img
                  src="/images/Logo.png"
                  alt={footerText.logoAlt}
                  className="h-11 w-11 object-contain"
                />

                <h3 className="font-bold text-lg">
                  {footerText.BrandName}
                </h3>

              </div>

             

              {/* Copyright */}
              <p className="text-center text-xs text-gray-500">
                {footerText.copyright}
              </p>

            </div>

          </div>

        </div>

      </section>

    </footer>
  );
}

export default Footer;
