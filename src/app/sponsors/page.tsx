import type { Metadata } from "next";
import SponsorsClient, { type SponsorTier } from "@/components/forumx/SponsorsClient";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Explore the partners and sponsors powering ${siteContent.brand.eventName}.`,
};

const currentSponsors: SponsorTier[] = [
  {
    category: "Title Partner",
    cols: 1,
    items: [
      {
        name: "SBI Life",
        subtitle: "Apne liye. Apno ke liye.",
        href: "https://www.sbilife.co.in/",
        logo: "/sponsors-logos/Title_Partner_1_2026/Title_Media_Partner_2_2026.png",
      },
    ],
  },
  {
    category: "Co-Title Partner",
    cols: 1,
    items: [
      {
        name: "blinkX",
        subtitle: "#ItsATraderThing • by JM Financial",
        href: "https://blinkx.in/",
        logo: "/sponsors-logos/Co-Title_Partner_2026/Co_Title_Partner_2026/C0_Title_Partner_2026.png",
      },
    ],
  },
  {
    category: "Title Media Partner",
    cols: 1,
    items: [
      {
        name: "THE TIMES OF INDIA",
        subtitle: "CHANGE Begins Here",
        href: "https://timesofindia.indiatimes.com/",
        logo: "/sponsors-logos/Title_Media_Partner(Brought to you by)_2026/Title_Media_Partner_2026.webp",
      },
    ],
  },
  {
    category: "Associate Partners",
    cols: 3,
    items: [
      {
        name: "Unicorn India Ventures",
        href: "https://www.unicornivc.com/",
        logo: "/sponsors-logos/Associate_Partner_2026/AI + DeepTech Track Partner_ Unicorn India Ventures/Associate_Partner_1_2026.png",
      },
      {
        name: "Bank of India Mutual Fund",
        href: "https://www.boimf.in/",
        logo: "/sponsors-logos/Associate_Partner_2026/Bank of India Mutual Fund/Associate_partner_2_2026.jpg",
      },
      {
        name: "INTENEXT",
        href: "https://intenext.in/",
        logo: "/sponsors-logos/Associate_Partner_2026/Intenext Solutions/Associate_Partner_3_2026.jpg",
      },
      {
        name: "MONAD",
        href: "https://www.monad.foundation/",
        logo: "/sponsors-logos/Associate_Partner_2026/Monad Foundation/Associate_partner_4_2026.png",
      },
    ],
  },
  {
    category: "Strategic Partner",
    cols: 1,
    items: [
      {
        name: "HDFC Campus Connect",
        href: "https://www.hdfc.bank.in/",
        logo: "/sponsors-logos/Strategic_Partner_2026/Strategic_Partner_2026/Strategic_Partner_2026.jpg",
      },
    ],
  },
  {
    category: "CAP Title Partner",
    cols: 1,
    items: [{ name: "PULSEBAND", href: "https://pulseband.in/" }],
  },
  {
    category: "CAP Partner",
    cols: 3,
    items: [
      { name: "Blessed Bharat", href: "https://blessedbharat.com/" },
      { name: "hoi polloi", href: "https://www.hoipolloi.design/" },
      { name: "TRIBE KOMBUCHA", href: "https://www.mountaintribe.in/" },
      { name: "Gift Kya De?", href: "https://giftkyade.com/" },
      {
        name: "NUTRIBS",
        href: "https://nutribs.com/",
        logo: "/sponsors-logos/CAP_Title_Partner_1_2026/CAP_Title_Partner_5_2026.webp",
      },
      { name: "TEINPRO", href: "https://teinpro.com/" },
      { name: "Hit Bull's Eye", href: "https://www.hitbullseye.com/" },
    ],
  },
  {
    category: "Automobile Partners",
    cols: 1,
    items: [
      {
        name: "e-went",
        href: "https://e-went.com/",
        logo: "/sponsors-logos/Automobile_Partner_2026/Automobile_Partner_2026.png",
      },
    ],
  },
  {
    category: "Corporate Partners",
    cols: 3,
    items: [
      {
        name: "QWR",
        href: "https://www.questionwhatsreal.com/",
        logo: "/sponsors-logos/Corporate_Partner_2026/Corporate_Partner_1_2026/Corporate_Partner_1_2026.svg",
      },
      { name: "SURYA", href: "https://www.surya.co.in/" },
      { name: "RECLA", href: "https://www.reclasteel.com/" },
    ],
  },
  {
    category: "Accommodation Partner",
    cols: 1,
    items: [
      {
        name: "The Event View",
        logo: "/sponsors-logos/Accommodation_Partner_2026/Accomodation_partner_2026.PNG",
      },
    ],
  },
  {
    category: "Merchandise Partner",
    cols: 1,
    items: [{ name: "ADBARK Threads", href: "https://www.indiamart.com/" }],
  },
  {
    category: "Ticketing Partner",
    cols: 1,
    items: [{ name: "MeraEvents", href: "https://www.meraevents.com/" }],
  },
  {
    category: "Technology Partner",
    cols: 1,
    items: [
      {
        name: "Tally",
        subtitle: "POWER OF SIMPLICITY",
        href: "https://tallysolutions.com/",
        logo: "/sponsors-logos/Technology_Partner_2026/Technology_Partner_2026.png",
      },
    ],
  },
  {
    category: "Study Abroad Partners",
    cols: 1,
    items: [
      {
        name: "IDP",
        href: "https://www.idp.com/",
        logo: "/sponsors-logos/Study_Abroad_Partner_2026.jpg",
      },
    ],
  },
  {
    category: "Official Beverage Partner",
    cols: 1,
    items: [
      {
        name: "CAMPA",
        href: "https://campabeverages.com/",
        logo: "/sponsors-logos/Official_Beverage_Partner_2026/Official_Beverage_Partner_2026.png",
      },
    ],
  },
  {
    category: "Entertainment Partner",
    cols: 1,
    items: [{ name: "WHITE HEAVEN", href: "https://www.whitehaven.in/" }],
  },
  {
    category: "Exclusive Experience Partner",
    cols: 1,
    items: [{ name: "klook", href: "https://www.klook.com/" }],
  },
  {
    category: "Gaming Partner",
    cols: 1,
    items: [
      {
        name: "FUTURE GAMING VR",
        href: "https://www.futuregaming.in/",
        logo: "/sponsors-logos/Gaming_Partner_2026/Gaming_Partner_2026.png",
      },
    ],
  },
  {
    category: "Hospitality Partner",
    cols: 1,
    items: [
      {
        name: "Resort Paradise",
        href: "https://resortparadise.in/",
        logo: "/sponsors-logos/Hospitality_Partner_2026/Hospitality_Partner_2026.png",
      },
    ],
  },
  {
    category: "Hydration Partner",
    cols: 2,
    items: [
      { name: "Aghora wellness", subtitle: "Premium Hydration Partner", href: "https://aghorawellness.com/" },
      { name: "ECOFIT", href: "https://www.ecofitofficials.com/" },
    ],
  },
  {
    category: "Incubation Partner",
    cols: 1,
    items: [
      {
        name: "Agri Incubation Partner IIT Kharagpur",
        href: "https://afbic.iitkgp.ac.in/",
        logo: "/sponsors-logos/Incubation_Partner_2026/Incubation_Partner_2026.jpg",
      },
    ],
  },
  {
    category: "Knowledge Partner",
    cols: 1,
    items: [
      {
        name: "WADHWANI FOUNDATION",
        href: "https://wadhwanifoundation.org/",
        logo: "/sponsors-logos/Knowledge_Partner_2026/Knowledge_Partner_2026.webp",
      },
    ],
  },
  {
    category: "Luxury Partner",
    cols: 1,
    items: [
      {
        name: "Classic Cars Calcutta",
        logo: "/sponsors-logos/Luxury_Partner_2026/Luxury_Partner_2026.jpg",
      },
    ],
  },
  {
    category: "Media Partners",
    cols: 4,
    items: [
      { name: "Aurum PropTech", href: "https://www.aurumproptech.in/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_1_2026.png" },
      { name: "The Business Scan", href: "https://www.thebusinessscan.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_2_2026.jpg" },
      { name: "CNBC", href: "https://www.cnbctv18.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_3_2026.jpg" },
      { name: "CNN NEWS 18", href: "https://www.news18.com/agency/cnn-news18.html", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_4_2026.jpg" },
      { name: "DNA", href: "https://www.dnaindia.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_5_2026.png" },
      { name: "DU Beat", href: "https://dubeat.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_6_2026.jpg" },
      { name: "edugraph", href: "https://www.telegraphindia.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_7_2026.jpg" },
      { name: "FPJ", href: "https://www.freepressjournal.in/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_8_2026.png" },
      { name: "KaroStartup", href: "https://www.karostartup.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_9_2026.jpg" },
      { name: "mid-day", href: "https://www.mid-day.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_10_2026.png" },
      { name: "NEWS 18 India", href: "https://www.news18.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_11_2026.jpg" },
      { name: "NEWS NATION", href: "https://www.newsnationtv.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_12_2026.jpg" },
      { name: "NEWS REACH", href: "https://newsreach.in/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_13_2026.jpg" },
      { name: "SiliconIndia", href: "https://www.siliconindia.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_14_2026.png" },
      { name: "StartupNews", href: "https://indianstartupnews.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_15_2026.png" },
      { name: "Youth Incorporated", href: "https://youthincmag.com/", logo: "/sponsors-logos/Media_Partner_2026/Media_Partner_16_2026.png" },
    ],
  },
];

const previousSponsors: SponsorTier[] = [
  {
    category: "Title Partner",
    cols: 1,
    items: [{ name: "MG", subtitle: "Morris Garages", href: "https://www.mgmotor.co.in/" }],
  },
  {
    category: "Co-Title Partner",
    cols: 1,
    items: [{ name: "TATA CAPITAL", subtitle: "Count on us", href: "https://www.tatacapital.com/" }],
  },
  {
    category: "Major Partner",
    cols: 3,
    items: [
      { name: "Stimulus", href: "https://www.stimulus.co.in/" },
      { name: "TASVA", href: "https://www.tasva.com/" },
      { name: "BSE", href: "https://www.bseindia.com/" },
      { name: "Nippon India Mutual Fund", href: "https://mf.nipponindiaim.com/" },
      { name: "WINZO", href: "https://www.winzogames.com/" },
      { name: "SMERGERS", href: "https://www.smergers.com/" },
    ],
  },
  {
    category: "Strategic Partner",
    cols: 1,
    items: [{ name: "BINANCE", href: "https://www.binance.com/" }],
  },
  {
    category: "Title Media Partner",
    cols: 1,
    items: [
      {
        name: "THE TIMES OF INDIA",
        subtitle: "CHANGE Begins Here",
        href: "https://timesofindia.indiatimes.com/",
        logo: "/sponsors-logos/Title_Media_Partner(Brought to you by)_2026/Title_Media_Partner_2026.webp",
      },
    ],
  },
  {
    category: "Product Expo Title Partner",
    cols: 1,
    items: [{ name: "REDOQ", href: "https://redoq.com/" }],
  },
  {
    category: "Associate Partners",
    cols: 3,
    items: [
      { name: "Aava", href: "https://www.aavawater.com/" },
      { name: "Sconto", href: "https://sconto.in/" },
      { name: "BV", href: "https://www.bharatventures.in/" },
      { name: "Invest School", href: "https://www.investschool.in/" },
      { name: "VisionIAS", href: "https://www.visionias.in/" },
      { name: "TrueScholar", href: "https://www.truescholar.in/" },
    ],
  },
  {
    category: "Corporate Partners",
    cols: 2,
    items: [
      { name: "PBS Money", href: "https://www.pbsmoney.in/" },
      { name: "flash", href: "https://flash.co/" },
    ],
  },
  {
    category: "Automobile Partners",
    cols: 3,
    items: [
      { name: "Audi Kolkata", href: "https://www.audi.in/" },
      { name: "TOYOTA", href: "https://www.toyotabharat.com/" },
      { name: "VC", href: "https://www.vc.com/" },
    ],
  },
  {
    category: "Silver Sponsors 2023",
    cols: 3,
    items: [
      { name: "Decathlon", href: "https://www.decathlon.in/" },
      { name: "MUSE", href: "https://www.museinc.com/" },
      { name: "terra", href: "https://www.terra.do/" },
    ],
  },
  {
    category: "Other Partners",
    cols: 3,
    items: [
      {
        name: "Wadhwani Foundation",
        href: "https://wadhwanifoundation.org/",
        logo: "/sponsors-logos/Knowledge_Partner_2026/Knowledge_Partner_2026.webp",
      },
      { name: "TUMI", href: "https://www.tumi.in/" },
      { name: "VISHAL", href: "https://www.vishalmegamart.com/" },
      { name: "Hindustan Pencils", href: "https://www.hindustanpencils.com/" },
      { name: "Classmate", href: "https://www.classmateshop.com/" },
      { name: "The Product Folks", href: "https://www.theproductfolks.com/" },
    ],
  },
];

export default function SponsorsPage() {
  return (
    <SponsorsClient
      currentSponsors={currentSponsors}
      previousSponsors={previousSponsors}
    />
  );
}
