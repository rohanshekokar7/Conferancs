"use client";

import { useState } from "react";

export default function ConferenceAboutText() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-5 max-w-4xl space-y-4 text-sm sm:text-base text-white/80 leading-relaxed">
      <p>
        The <strong className="text-white">Product Innovation and Entrepreneurship Conference</strong>, organized by the{" "}
        <strong className="text-white">Rajendra Mishra School of Engineering Entrepreneurship (RMSoEE), IIT Kharagpur</strong>, and coordinated by{" "}
        <strong className="text-white">E-Cell, IIT Kharagpur</strong>, is a premier academic and industry platform dedicated to fostering innovation, product development, and entrepreneurial excellence. The conference aims to bring together academicians, researchers, industry leaders, technology innovators, startup founders, investors, and aspiring entrepreneurs to exchange ideas, share knowledge, and explore emerging opportunities at the intersection of technology, business, and society.
      </p>

      {expanded && (
        <>
          <p>
            The conference seeks to promote a culture of innovation-driven entrepreneurship by facilitating meaningful dialogue between academia and industry. It will provide a platform to showcase cutting-edge research, emerging technologies, innovative products, entrepreneurial journeys, and successful models of technology commercialisation. Through keynote addresses, expert interactions, research presentations, panel discussions, and networking opportunities, the conference will encourage participants to explore pathways for transforming ideas and research outcomes into viable products, scalable ventures, and impactful solutions to real-world challenges.
          </p>
          <p>
            With a focus on contemporary developments in areas such as Artificial Intelligence, Semiconductor Technologies, Deep Tech, Digital Innovation, and emerging entrepreneurial ecosystems, the conference aspires to strengthen collaboration among researchers, innovators, startups, established enterprises, and investors. It will also highlight the critical role of interdisciplinary research, product thinking, market validation, intellectual property, and venture creation in translating technological advancements into societal and economic value.
          </p>
          <p>
            Through this initiative, RMSoEE and E-Cell, IIT Kharagpur, aim to establish a vibrant forum for thought leadership, knowledge exchange, and collaborative innovation, inspiring the next generation of technology entrepreneurs and contributing to a dynamic, innovation-led entrepreneurial ecosystem.
          </p>
        </>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#60a5fa] hover:text-white transition cursor-pointer"
      >
        {expanded ? "Show Less ↑" : "Read More ↓"}
      </button>
    </div>
  );
}
