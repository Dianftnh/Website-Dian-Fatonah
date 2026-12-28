import { usePageMeta } from '../../../shared/hooks/usePageMeta';
import Contact from '../Contact';

export default function ContactPage() {
  usePageMeta({
    title: 'Kontak | Portofolio Dian Fatonah',
    description:
      'Hubungi Dian Fatonah untuk peluang di bidang Data Analytics, operasional, dashboard & pelaporan, serta administrasi dan program CSR.',
  });

  return <Contact />;
}
