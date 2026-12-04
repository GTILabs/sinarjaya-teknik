"use client";

import { Accordion } from "@heroui/react";
import { faqs } from "@/lib/faqs";

export function Faq() {
  return (
    <Accordion className="rounded-lg border border-ink/10 bg-white">
      {faqs.map((f) => (
        <Accordion.Item key={f.q}>
          <Accordion.Heading>
            <Accordion.Trigger className="font-semibold text-ink">
              {f.q}
              <Accordion.Indicator />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-ink/70">{f.a}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
