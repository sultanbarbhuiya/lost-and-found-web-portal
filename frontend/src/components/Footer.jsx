function Footer() {

  return (

    <footer className="
      bg-black
      text-white
      mt-16
      py-8
      px-4
      text-center
    ">

      <p className="
        text-sm
        md:text-base
        text-gray-300
      ">

        © 2026 Lost & Found Web Portal
        {" | "}
        All Rights Reserved

      </p>

      <p className="
        mt-4
        text-lg
        font-semibold
        text-gray-300
      ">

        Contact Us

      </p>

      <div className="
        flex
        justify-center
        items-center
        gap-6
        mt-1
        text-sm
        md:text-base
        text-red-100
      ">

        <a
          href="https://wa.me/919148496430"
          target="_blank"
          rel="noreferrer"
          className="
            hover:text-green-400
            transition
          "
        >

          WhatsApp

        </a>

        <a
          href="mailto:sultanbarbhuiya2004@gmail.com"
          className="
            hover:text-blue-400
            transition
          "
        >

          Email

        </a>

        <a
          href="tel:9148496430"
          className="
            hover:text-gray-400
            transition
          "
        >

          Contact

        </a>

      </div>

    </footer>

  );

}

export default Footer;