import React from "react";

interface InputOneTimePasswordProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  email: string,
}

function InputOneTimePassword({ otp, setOtp, email }: InputOneTimePasswordProps) {
  const inputRefs = React.useRef<HTMLInputElement[]>([]);

  const handleChange = (index: number, value: string): void => {
    const newOtp = [...otp];
    newOtp[index] = value.replace(/[^0-9]/g, "");
    setOtp(newOtp);

    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  function handleBackspace(event: React.KeyboardEvent<HTMLInputElement>, index: number): void {
    const target = event.target as HTMLInputElement;
    if (event.key === "Backspace" && !target.value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }

  return (
    <div className="max-w-sm mx-auto">
      <p className="text-center font-medium text-sm">
        Enter the 4-digit OTP sent to{" "}
        <span className="font-light text-xs text-blue-800"><br/>{email}</span>
      </p>

      <div className="my-4 flex justify-center gap-2">
        {otp.map((digit, index) => (
          <React.Fragment key={index}>
            <input
              type="text"
              maxLength={1}
              className="w-10 text-center text-lg p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-gray-400"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleBackspace(e, index)}
              ref={(el) => { inputRefs.current[index] = el as HTMLInputElement; }}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default InputOneTimePassword;
