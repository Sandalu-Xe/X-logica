import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  OrganicGlobe,
  OrganicBrowser,
  OrganicRobot,
  OrganicDesign,
  HandDrawnFilter
} from './HandDrawnIcons';

const services = [
  {
    icon: <OrganicGlobe className="w-8 h-8" />,
    title: 'Business Growth',
    description: 'Help businesses attract more customers and discover new revenue opportunities.',
    category: 'Digital presence',
    benefit: 'Reach more customers with websites, eCommerce, SEO and digital portfolios.',
    color: 'bg-white text-blue-600 border border-gray-100',
    blob: 'rounded-[24%_76%_35%_65%_/_53%_30%_70%_47%]',
    hover: 'group-hover:rotate-12'
  },
  {
    icon: <OrganicBrowser className="w-8 h-8" />,
    title: 'Business Optimization',
    description: 'Simplify daily operations and reduce unnecessary manual work.',
    category: 'Business systems',
    benefit: 'Manage your business efficiently with booking systems, CRM, inventory tools and dashboards.',
    color: 'bg-white text-purple-600 border border-gray-100',
    blob: 'rounded-[65%_35%_76%_24%_/_47%_70%_30%_53%]',
    hover: 'group-hover:-rotate-12'
  },
  {
    icon: <OrganicRobot className="w-8 h-8" />,
    title: 'Artificial Intelligence',
    description: 'Introduce intelligent assistants, automation and data-driven decisions.',
    category: 'AI solutions',
    benefit: 'Improve customer service and access to information with AI assistants, voice agents and retrieval-augmented generation (RAG) systems.',
    color: 'bg-white text-green-600 border border-gray-100',
    blob: 'rounded-[40%_60%_40%_60%_/_60%_40%_60%_40%]',
    hover: 'group-hover:scale-110'
  },
  {
    icon: <OrganicDesign className="w-8 h-8" />,
    title: 'Digital Transformation',
    description: 'Help traditional businesses adopt modern digital technologies.',
    category: 'Intelligent automation',
    benefit: 'Save time by automating workflows, emails, reports and reminders.',
    color: 'bg-white text-violet-600 border border-gray-100',
    blob: 'rounded-[30%_70%_70%_30%_/_50%_50%_50%_50%]',
    hover: 'group-hover:rotate-6'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function PillarAnimation({ slug, title }: { slug: string; title: string }) {

  function fullscreen(element: HTMLVideoElement) {
    if (document.fullscreenElement === element) return;
    const native = element as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (element.requestFullscreen && document.fullscreenEnabled) {
      void element.requestFullscreen().catch(() => {});
    } else {
      native.webkitEnterFullscreen?.();
    }
  }

  return (
    <video width={960} height={540}
      className="relative z-20 mt-5 w-full rounded-xl touch-manipulation"
      src={`/animations/${slug}.mp4`} aria-label={`${title} animation. Tap or press Enter for fullscreen.`}
      autoPlay muted playsInline tabIndex={0}
      onClick={event => fullscreen(event.currentTarget)}
      onKeyDown={event => { if (event.key === 'Enter') fullscreen(event.currentTarget); }}

    />
  );
}

function ServiceCard({ service, active, onSelect }: {
  service: typeof services[number];
  active: boolean;
  onSelect: () => void;
}) {
  const slug = service.title.toLowerCase().replaceAll(' ', '-');
  return (
    <motion.div
      variants={itemVariants}
      className={`group flex flex-col items-start p-6 sm:p-10 border ${active ? 'bg-blue-50 border-blue-300' : 'bg-white border-gray-100'} rounded-[2.5rem] hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)] transition-all duration-700 relative overflow-hidden`}
    >
      <div
        className={`w-16 h-16 flex items-center justify-center mb-10 relative z-10 transition-all duration-1000 ${service.blob} ${service.hover} ${service.color}`}
        style={{
          boxShadow: "inset 0 0 20px rgba(0,0,0,0.02)"
        }}
      >
        {service.icon}
      </div>

      <h3 className="text-2xl font-bold text-premium-black mb-4 relative z-10 group-hover:text-accent-blue transition-colors duration-500 font-serif">
        {service.title}
      </h3>
      <p className="text-gray-600 text-base leading-relaxed mb-5 relative z-10 font-sans font-normal">
        {service.description}
      </p>

      <h4 className="font-semibold text-premium-black">{service.category}</h4>
      <p className="mt-1 mb-6 text-gray-600 leading-relaxed">{service.benefit}</p>
      <button type="button" aria-expanded={active} onClick={onSelect} className="mt-auto inline-flex items-center gap-3 text-sm font-bold text-premium-black group-hover:text-accent-blue transition-all after:absolute after:inset-0 after:z-[11]">
        <span className="underline underline-offset-8 decoration-gray-300 group-hover:decoration-accent-blue transition-colors">{`${active ? 'Close' : 'Explore'} ${service.title} animation`}</span>
        <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform duration-500" />
      </button>
      {active && (
        <PillarAnimation slug={slug} title={service.title} />
      )}
    </motion.div>
  );
}

export default function Services() {
  const [selected, setSelected] = React.useState<string | null>(null);
  return (
    <section id="solutions" className="py-24 md:py-32 bg-white relative bg-grain">
      <HandDrawnFilter />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-10"
        >
          <div className="max-w-3xl">
            <motion.span variants={itemVariants} className="text-[10px] font-bold tracking-[0.3em] text-accent-sage uppercase mb-6 block opacity-60">Our services</motion.span>
            <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-premium-black leading-[1.1] font-serif">
              Four core{' '}
              <span className="text-accent-blue italic relative">
                business pillars
              </span>
            </motion.h2>
          </div>

        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} active={selected === service.title}
              onSelect={() => setSelected(selected === service.title ? null : service.title)} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
