import Image from "next/image";
import React from "react";

const ContactSection: React.FC = () => (
  <footer id="contato" className="py-16 mt-16">
    <div className="max-w-6xl mx-auto border-t border-gray-200 pt-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <p className="text-lg text-cyan-500 mb-2 font-medium">
            Vamos conversar?
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mb-6 md:mb-0">
            Entre em contato
          </h2>
        </div>
        <div className="flex flex-col space-y-2 text-sm">
          <a
            href="mailto:fernandamascheti@gmail.com"
            className="text-cyan-500 hover:underline transition flex gap-1"
            aria-label="Enviar email para fernandamascheti@gmail.com"
          >
            <Image
              src={"/mail.svg"}
              alt={"email"}
              style={{ objectFit: "cover" }}
              height={7}
              width={20}
            />{" "}
            <span className="text-[#6E859F]">fernandamascheti@gmail.com</span>
          </a>
          <a
            href="https://linkedin.com/in/fernandamascheti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-500 hover:underline transition flex gap-1"
            aria-label="Perfil do LinkedIn de Fernanda Mascheti"
          >
            <Image
              src={"/linkedin.svg"}
              alt={"linkedin"}
              style={{ objectFit: "cover" }}
              height={7}
              width={20}
            />{" "}
            <span className="text-[#6E859F]">/fernandamascheti</span>
          </a>
          <a
            href="https://github.com/fernandamascheti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-500 hover:underline transition flex gap-1"
            aria-label="Perfil do GitHub de Fernanda Mascheti"
          >
            <Image
              src={"/github.svg"}
              alt={"github"}
              style={{ objectFit: "cover" }}
              height={7}
              width={20}
            />{" "}
            <span className="text-[#6E859F]">/fernandamascheti</span>
          </a>
        </div>
      </div>
      <div className="text-center mt-12 text-sm text-gray-500">
        <p>&copy; Copyright 2025. Produzido por Fernanda Mascheti</p>
      </div>
    </div>
  </footer>
);

export default ContactSection;
