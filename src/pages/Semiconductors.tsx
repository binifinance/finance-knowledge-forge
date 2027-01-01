import { CategoryPage } from '@/components/CategoryPage';
import { Cpu, Factory, Layers, Zap } from 'lucide-react';

const Semiconductors = () => {
  return (
    <CategoryPage
      section="Semiconductors"
      breadcrumb="Semiconductors"
      title="Semiconductors"
      description="Industry analysis covering compute chips, foundries, memory bottlenecks, and the semiconductor supply chain powering AI and modern hardware."
      searchPlaceholder="Search semiconductor articles, chips, and supply chain notes..."
      latestHeading="Latest Semiconductor Analysis"
      emptyHeading="No semiconductor articles yet"
      emptyDescription="New semiconductor research, foundry updates, and supply chain analyses will be published here regularly."
      emptyIcon={Cpu}
      subcategories={[
        { name: 'Compute & GPUs', icon: Cpu, keywords: ['gpu', 'asic', 'accelerator', 'compute', 'chip'] },
        { name: 'Foundries & Lithography', icon: Factory, keywords: ['foundry', 'tsmc', 'asml', 'euv', 'fab'] },
        { name: 'Memory & HBM', icon: Layers, keywords: ['hbm', 'dram', 'memory', 'packaging', 'cowos'] },
        { name: 'Power & Supply Chain', icon: Zap, keywords: ['power', 'energy', 'supply chain', 'semiconductor'] },
      ]}
    />
  );
};

export default Semiconductors;
