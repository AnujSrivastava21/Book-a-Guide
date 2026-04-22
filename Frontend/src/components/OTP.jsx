import React, { useRef, useState } from "react";

const OTP = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputs = useRef([]);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    const finalOtp = otp.join("");
    console.log("Entered OTP:", finalOtp);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">

      <div className="bg-white/40 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-center w-[350px]">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">
          Enter OTP
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          We’ve sent a 6-digit code to your phone
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputs.current[index] = el)}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-lg font-semibold rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5C0A2E]"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#5C0A2E] text-white py-2 rounded-lg hover:bg-[#4a0825] transition"
        >
          Verify OTP
        </button>

        <p className="text-xs text-gray-500 mt-4">
          Didn’t receive code?{" "}
          <span className="text-blue-600 cursor-pointer">Resend</span>
        </p>
      </div>
    </div>
  );
};

export default OTP;