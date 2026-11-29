'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useId, useState } from 'react';
import type { Service } from '@/lib/services-data';

type ServiceRowsProps = { items: Service[]; initialOpen?: number };

/** Numbered rows that expand to show a service summary and a link to its page. */
export function ServiceRows({ items, initialOpen = 0 }: ServiceRowsProps) {
  const [open, setOpen] = useState<number | null>(initialOpen);
  const idPrefix = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className="service-rows">
      {items.map((service, index) => {
        const isOpen = open === index;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <div className={`service-item${isOpen ? ' is-open' : ''}`} key={service.slug}>
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="service-row"
              onClick={() => setOpen(isOpen ? null : index)}
              type="button"
            >
              <span className="mono">{String(index + 1).padStart(2, '0')}</span>
              <span className="service-row-title">{service.name}</span>
              <span className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
              <span aria-hidden="true" className="row-arrow"><ArrowRight size={18} /></span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  animate={{ height: 'auto', opacity: 1 }}
                  className="service-row-detail"
                  data-service={service.name}
                  data-testid="service-detail"
                  exit={{ height: 0, opacity: 0 }}
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div>
                    <p>{service.description}</p>
                    <Link className="btn" href={`/services/${service.slug}`}>
                      Explore {service.name} services <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Services({ items }: { items: Service[] }) {
  return (
    <section aria-labelledby="services-heading" className="section shell" id="services" tabIndex={-1}>
      <div className="section-head">
        <h2 id="services-heading">Ten services, one point of contact.</h2>
        <p>Pick one, or combine several. Every engagement has a single owner from first call to after-launch support.</p>
      </div>
      <ServiceRows items={items} />
      <div style={{ marginTop: 28 }}>
        <Link className="btn" href="/services">View all services <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </div>
    </section>
  );
}
