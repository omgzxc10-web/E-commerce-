
import {
  Palette,
  Truck,
  ShieldCheck,
  Headset,
} from "lucide-react";

import "./NexusBenefits.css";

const benefits = [
  {
    id: 1,
    icon: Palette,
    title: "Custom Experience",
    description: "Personalize your gear your way.",
  },
  {
    id: 2,
    icon: Truck,
    title: "Reliable Delivery",
    description: "Carefully handled order delivery.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Product Warranty",
    description: "Support under warranty conditions.",
  },
  {
    id: 4,
    icon: Headset,
    title: "After-Sales Care",
    description: "We're here when you need us.",
  },
];

export default function NexusBenefits() {
  return (
    <section className="nexus-benefits">

      <div className="nexus-benefits__heading">
        <span>WHY CHOOSE NEXUS</span>
        <h2>THE NEXUS STANDARD.</h2>
      </div>

      <div className="nexus-benefits__grid">
        {benefits.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="nexus-benefits__item"
              key={item.id}
            >
              <div className="nexus-benefits__icon">
                <Icon size={30} strokeWidth={1.5} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          );
        })}
      </div>

    </section>
  );
}
