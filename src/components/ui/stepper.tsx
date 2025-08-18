import type React from "react";
import { cn } from "@/lib/utils";
import { User, Target, UserCheck } from "lucide-react";

export interface StepperStep {
   id: string;
   title: string;
   description: string;
   icon?: React.ComponentType<{ className?: string }>;
   label?: string; // optional label above title
   time?: string; // optional time/date like "May, 2023"
}

interface StepperProps {
   steps: StepperStep[];
   currentStep: number;
   className?: string;
}

export function Stepper({ steps, currentStep, className }: Readonly<StepperProps>) {
   return (
      <div className={cn("-my-6 ", className)}>
         {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            const Icon = step.icon;

            return (
               <div key={step.id} className="relative pl-6 py-12 group">
                  <div
                     className={`flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden
                before:absolute before:left-2 before:h-full before:px-px before:bg-primary-muted
                before:self-start before:-translate-x-1/2 before:translate-y-3`}
                  >
                     {/* Icon */}
                     {Icon && (
                        <div
                           className={`absolute left-2  p-3 rounded-full -translate-x-1/2 -translate-y-[2px] z-10 ${isActive ? "bg-primary-muted border-3 border-primary" : "bg-white"}`}
                        >
                           <Icon
                              className={cn(
                                 "w-5 h-5 rounded-full",
                                 isActive ? "text-primary" : isCompleted ? "text-green-600" : "text-slate-400",
                              )}
                           />
                        </div>
                     )}

                     {/* Title */}
                     <div className="text-lg font-bold text-white ms-10">{step.title}</div>
                  </div>

                  {/* Content */}
                  <p className="text-white/70 text-sm font-light leading-relaxed ms-10">{step.description}</p>
               </div>
            );
         })}
      </div>
   );
}

// Example usage with default steps
export const defaultSteps: StepperStep[] = [
   {
      id: "personal-info",
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: User,
      // label: "Step One",
      // time: "Jan, 2024",
   },
   {
      id: "focus-area",
      title: "Focus Area",
      description: "Choose topics you enjoy learning about",
      icon: Target,
      // label: "Step Two",
      // time: "Feb, 2024",
   },
   {
      id: "build-profile",
      title: "Build Profile",
      description: "To get better experience.",
      icon: UserCheck,
      // label: "Step Three",
      // time: "Mar, 2024",
   },
];
