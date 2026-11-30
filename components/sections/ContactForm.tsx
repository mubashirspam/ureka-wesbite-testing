"use client";

import { useState } from "react";

const fields = [
  { id: "Full-Name", label: "Full Name", type: "text" },
  { id: "email-address", label: "email address", type: "email" },
  { id: "Phone-Number", label: "Phone Number", type: "tel" },
];

const input =
  "block w-full h-[60px] mb-0 border border-[#2a2a2a1a] bg-[#2a2a2a05] px-4 py-[14px] align-middle font-body text-b3 leading-[1.42857] font-normal text-n4 outline-none placeholder:text-[#2a2a2a80] focus:border-[#3898ec] max-mob:text-b2";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mb-[15px]">
      {sent ? (
        <div className="bg-[#ddd] p-5 text-center text-b2">
          Thank you! Your submission has been received!
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div className="flex w-full flex-col gap-g5">
            {fields.map((f) => (
              <div key={f.id} className="flex w-full flex-col gap-3">
                <label htmlFor={f.id}>{f.label}</label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  placeholder="Type Here"
                  maxLength={256}
                  className={input}
                />
              </div>
            ))}
            <div className="flex w-full flex-col gap-3">
              <label htmlFor="Message">Message</label>
              <textarea
                id="Message"
                name="Message"
                maxLength={5000}
                placeholder="Tell us about your needs, eg. request a meeting ....."
                className={`${input} h-[150px] max-mob:h-[120px]`}
              />
            </div>
          </div>
          <input
            type="submit"
            value="Send Message"
            className="mt-g5 inline-block cursor-pointer border-0 bg-c2 bg-[url('/images/arrow-narrow-right-3-17c1b.svg')] bg-[position:88%_48%] bg-no-repeat py-6 pr-[60px] pl-[38px] font-heading text-b1 leading-xl font-normal text-n1 uppercase transition-all duration-300 ease-in-out hover:bg-n4"
          />
        </form>
      )}
    </div>
  );
}
