import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/services-data';

export function ServiceGrid() {
  return (
    <div className="service-list">
      {services.map((service, index) => (
        <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
          <span className="mono">{String(index + 1).padStart(2, '0')}</span>
          <h2>{service.name}</h2>
          <div className="service-card-copy">
            <p>{service.description}</p>
            <div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <span aria-hidden="true" className="row-arrow"><ArrowRight size={18} /></span>
        </Link>
      ))}
    </div>
  );
}
