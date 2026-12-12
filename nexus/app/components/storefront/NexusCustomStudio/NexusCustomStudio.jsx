
import {
  Palette,
  SlidersHorizontal,
  Eye,
  ArrowUpRight,
} from "lucide-react";

import "./NexusCustomStudio.css";

const customSteps = [
  {
    id: 1,
    icon: Palette,
    number: "01",
    title: "CHOOSE YOUR GEAR",
    description:
      "เลือกอุปกรณ์ที่ต้องการนำมาปรับแต่ง",
  },
  {
    id: 2,
    icon: SlidersHorizontal,
    number: "02",
    title: "MAKE IT YOURS",
    description:
      "เลือกสี วัสดุ และรายละเอียดตามสไตล์ของคุณ",
  },
  {
    id: 3,
    icon: Eye,
    number: "03",
    title: "REVIEW YOUR DESIGN",
    description:
      "ตรวจสอบรายละเอียดก่อนยืนยันการสั่งทำ",
  },
];

export default function NexusCustomStudio() {
  return (
    <section className="custom-studio">

      <div className="custom-studio__visual">
        <img
          src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=1200"
          alt="Custom mechanical keyboard"
        />

        <div className="custom-studio__image-overlay">
          <span>NEXUS / CUSTOM COLLECTION</span>
          <h3>MADE TO<br />MATCH YOUR STYLE.</h3>
        </div>

        <div className="custom-studio__image-tag">
          <span className="custom-studio__dot" />
          PERSONALIZE YOUR GEAR
        </div>
      </div>

      <div className="custom-studio__content">

        <span className="custom-studio__eyebrow">
          NEXUS CUSTOM STUDIO
        </span>

        <h2>
          MAKE IT
          <br />
          <span>YOUR OWN.</span>
        </h2>

        <p className="custom-studio__intro">
          Your setup should reflect your identity.
          Explore custom options and create gaming
          gear that feels uniquely yours.
        </p>

        <div className="custom-studio__steps">
          {customSteps.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="custom-studio__step"
                key={item.id}
              >
                <div className="custom-studio__step-icon">
                  <Icon size={21} strokeWidth={1.5} />
                </div>

                <div className="custom-studio__step-info">
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <a
          href="/custom"
          className="custom-studio__button"
        >
          EXPLORE CUSTOM
          <ArrowUpRight size={18} />
        </a>

      </div>
    </section>
  );
}
