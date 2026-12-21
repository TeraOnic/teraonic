import Star from "../../../assets/testimonials/Star.svg";
const TestimonialBox = ({ pic, name, designation, testimonial, stars = 5 }) => {
  return (
    <div className="flex flex-col justify-center text-center items-center gap-6 w-full">
      <img src={pic} alt={name ? `Portrait of ${name}` : ""} width="80" height="80" className="size-20 rounded-full" />
      <div>
        <h3 className="text-secondary text-2xl font-bold">{name}</h3>
        <h3 className="text-[#60656F] text-2xl">{designation}</h3>
        <div className="stars flex justify-center gap-1 mt-2" role="img" aria-label={`Rated ${stars} out of 5 stars`}>
          {Array.from({ length: stars }).map((_, idx) => (
            <img src={Star} alt="" aria-hidden="true" width="23" height="21" key={idx} />
          ))}
        </div>
      </div>
      <p className="text-2xl font-normal overflow-auto max-w-5xl text-justify md:text-center">
        "{testimonial}"
      </p>
    </div>
  );
};

export default TestimonialBox;
