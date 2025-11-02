import React from "react";
import ceoPhoto4 from "../../assets/ceo-photo-4.webp";

const PortraitImage: React.FC = () => {
  return (
    <img
      src={ceoPhoto4}
      className="object-cover h-[785px] w-[448px] md:block hidden"
      alt="Portrait of Vaibhav"
      loading="lazy"
    />
  );
};

export default PortraitImage;
