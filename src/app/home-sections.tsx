import { CustomersSection } from "./home/customers-section";
import { DemoSection } from "./home/demo-section";
import { PlatformSection } from "./home/platform-section";
import { PayersSection, ProvidersSection } from "./home/audiences-section";
import { TestimonialsSection } from "./home/testimonials-section";

export function HomeSections() {
  return (
    <>
      <CustomersSection />
      <ProvidersSection />
      <PlatformSection />
      <TestimonialsSection />
      <PayersSection />
      <DemoSection />
    </>
  );
}
