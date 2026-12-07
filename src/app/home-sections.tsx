import { CustomersSection } from "./home/customers-section";
import { DemoSection } from "./home/demo-section";
import { PayersSection } from "./home/payers-section";
import { PlatformSection } from "./home/platform-section";
import { ProvidersSection } from "./home/providers-section";
import { TestimonialsSection } from "./home/testimonials-section";

export function HomeSections() {
  return (
    <>
      <ProvidersSection />
      <PlatformSection />
      <CustomersSection />
      <TestimonialsSection />
      <PayersSection />
      <DemoSection />
    </>
  );
}
