const BusinessCard = () => {
  return (
    <div className="max-w-[450px] bg-primary text-white md:w-[24.5rem] w-full rounded-2xl h-60 p-4 flex justify-between flex-col">
      <div className="flex justify-between">
        <h2 className="text-secondary font-nura">TERAONIC</h2>
        <img src="/QRcode.png" alt="TeraOnic QR code" width="50" height="50" />
      </div>
      <div className="weight-700 text-end text-xs">
        <p>From Code To Impact</p>
        <p>AI | Web & Mobile | UI/UX </p>
      </div>
      <div className="flex justify-between gap-8">
        <div className="flex gap-2.5">
          <img src="/gray-whatsapp.svg" alt="" aria-hidden="true" width="16" height="16" />
          <p className="text-xs text-[#AEAEAE]">+923219747270</p>
        </div>
        <div className="flex gap-2.5 mr-4">
          <img src="/gray-mail.svg" alt="" aria-hidden="true" width="16" height="16" />
          <p className="text-xs text-[#AEAEAE]">info@teraonic.com</p>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
