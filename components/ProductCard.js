import Image from "next/image";
import { whatsappLink } from "@/lib/site";

export default function ProductCard({ name, emoji, image, description, sizes }) {
  return (
    <div className="group bg-ivory rounded-3xl overflow-hidden border border-rose-light/50 shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3]">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
      <div className="p-6">
        <h3 className="font-heading font-medium text-xl text-foreground mb-1">
          {emoji ? `${emoji} ` : ""}
          {name}
        </h3>
        <p className="text-sm text-foreground/70 font-light mb-4">
          {description}
        </p>
        <ul className="text-sm text-foreground/70 font-light mb-3">
          {sizes.map((size) => (
            <li
              key={size.label}
              className="flex justify-between border-b border-dashed border-rose-light/60 py-1 last:border-0"
            >
              <span>{size.label}</span>
              <span>{size.price}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-sage-dark italic mb-4">
          Available in any colour — just ask!
        </p>
        <a
          href={whatsappLink(`Hi Neeru! I'm interested in the ${name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-rose-dark hover:text-rose-dark/70 transition-colors"
        >
          Interested? Say hello 👇
        </a>
      </div>
    </div>
  );
}
