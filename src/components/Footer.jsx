
import { footerText } from "../constants/text";
import {
  FaApple,
  FaGooglePlay,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
function Footer() {

 const socialIcons = {
  Instagram: FaInstagram,
  Facebook: FaFacebook,
  LinkedIn: FaLinkedin,
};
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
           {/* app icons*/}
           <div className="mt-4  flex flex-col gap-3 ">
            <p className=" leading-tight font-serif text-white font-semibold">
              {footerText.app.title}
            </p>
            <p className=" mt-2 text-sm text-gray-400 md:whitespace-nowrap">
              {footerText.app.description}
            </p>
              <a 
              href={footerText.app.appStore.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerText.app.appStore.ariaLabel}
             className="flex w-40 items-center gap-2.5 rounded-lg border border-gray-600 bg-black px-3 py-1 transition-colors hover:border-gray-400">
                <FaApple className="shrink-0 text-white" size={22} />
                <div className="leading-tight">
                  <p className="text-[9px] text-gray-300">
                    {footerText.app.appStore.topText}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {footerText.app.appStore.bottomText}
                  </p>
                </div>

              </a>


          
            <a href={footerText.app.googlePlay.href}
             target="_blank"
             rel="noopener noreferrer"
             aria-label={footerText.app.googlePlay.ariaLabel}
               className="flex w-40 items-center gap-2.5 rounded-lg border border-gray-600 bg-black px-3 py-1 transition-colors hover:border-gray-400">
              <FaGooglePlay className="shrink-0 text-white " size={22}/>
              <div className="leading-tight">
                <p className=" font-normal text-gray-300 text-[9px]">
                  {footerText.app.googlePlay.topText}
                </p>
              <p className=" font-sans text-white  text-sm font-semibold ">
                {footerText.app.googlePlay.bottomText}
              </p>
              </div>
             </a>
          </div>
         </div>
          {/* Bottom Footer */}
          <div className="mt-12 border-t   border-gray-700 pt-8 ">

            <div className="flex flex-col items-center justify-between  sm:flex-row">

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
              

                        {/* Social Media Icons */}
          <div className="flex items-center gap-5">
            {footerText.sociallink.map((item) => {
              const Icon = socialIcons[item.name];
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  <Icon size={18} />
                </a>
              );
            })}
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
