import React from "react";

interface StepperProps {
  step: "email" | "otp" | "reset";
}

const Stepper = ({ step }: StepperProps) => {
  const steps = ["email", "otp", "reset"];
  const currentStep = steps.indexOf(step);

  return (
    <div className="flex justify-center my-8">
      <div className="flex items-center gap-4">
        {steps.map((s, index) => {
          const active = index <= currentStep;

          return (
            <React.Fragment key={s}>
              {/* Circle */}
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
                ${
                  active
                    ? "bg-[#40E0D0] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {index + 1}
              </div>

              {/* Line */}
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-[2px] ${
                    index < currentStep
                      ? "bg-[#40E0D0]"
                      : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;