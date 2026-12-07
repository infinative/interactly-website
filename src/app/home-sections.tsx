import { CustomersSection } from "./home/customers-section";
import { DemoSection } from "./home/demo-section";
import { PlatformSection } from "./home/platform-section";
import { AudiencesSection } from "./home/audiences-section";
import { TestimonialsSection } from "./home/testimonials-section";

export function HomeSections() {
  return (
    <>
      <CustomersSection />
      <AudiencesSection />
      <PlatformSection />
      <TestimonialsSection />
      <DemoSection />
    </>
  );
}
