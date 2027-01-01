import { CategoryPage } from '@/components/CategoryPage';
import { Bot, Brain, Cpu, Sparkles } from 'lucide-react';

const AI = () => {
  return (
    <CategoryPage
      section="AI"
      breadcrumb="AI"
      title="AI & Technology"
      description="Developments in AI agents, foundation models, automation workflows, and practical infrastructure shaping software and financial research."
      searchPlaceholder="Search AI articles, models, and agent insights..."
      latestHeading="Latest AI Analysis"
      emptyHeading="No AI articles yet"
      emptyDescription="New AI research, agent frameworks, and practical guides will be published here regularly."
      emptyIcon={Brain}
      subcategories={[
        { name: 'Agents & Automation', icon: Bot, keywords: ['agent', 'automation', 'workflow'] },
        { name: 'Models & Reasoning', icon: Brain, keywords: ['model', 'llm', 'reasoning', 'rope'] },
        { name: 'AI Infrastructure', icon: Cpu, keywords: ['inference', 'training', 'gpu', 'compute'] },
        { name: 'Applied AI', icon: Sparkles, keywords: ['prompt', 'coding', 'factory', 'copilot'] },
      ]}
    />
  );
};

export default AI;
