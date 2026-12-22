import { CustomBtn, ServiceBullet, SubserviceData } from "@/app/utils/types";
import ContactBtn from "../buttons/ContactBtn";
import { Diamond } from "lucide-react";

type Props = {
  className?: string;
  data: SubserviceData;
  contactBtn?: CustomBtn;
};

export default function ServicesOverview({
  className,
  data,
  contactBtn,
}: Props) {
  return (
    <div className={` ${className}`}>
      <article className="flex items-start justify-between">
        <div className="">
          <div className="flex-1">
            <h3>{data.subheadline}</h3>
            <h2 className="max-w-2xl">{data.headline}</h2>
          </div>
          <p className="max-w-2xl flex-1">{data.intro}</p>
        </div>
      </article>
      <div className="grid md:grid-cols-3 gap-8 pt-8 lg:pt-12 xl:pt-16">
        {data.bullets.map((bullet, index) => (
          <div key={index} className={`max-w-lg`}>
            <div className="flex items-start gap-2">
              <Diamond className="shrink-0 text-gold mt-1" size={16} />
              <h3 className="">{bullet.header}</h3>
            </div>
            <p className="ml-6">{bullet.text}</p>
          </div>
        ))}
      </div>
      {contactBtn && <ContactBtn className="lg:hidden mt-8 md:mt-16" />}
    </div>
  );
}
