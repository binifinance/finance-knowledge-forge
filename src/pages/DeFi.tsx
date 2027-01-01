import { CategoryPage } from '@/components/CategoryPage';
import { ArrowLeftRight, Coins, Landmark, LineChart } from 'lucide-react';

const DeFi = () => {
  return (
    <CategoryPage
      section="DeFi"
      breadcrumb="DeFi"
      title="DeFi & Onchain Markets"
      description="Research on decentralized lending, DEX and perpetuals liquidity, tokenized equities, stablecoins, and evolving onchain market structure."
      searchPlaceholder="Search DeFi articles, protocols, and onchain metrics..."
      latestHeading="Latest DeFi Analysis"
      emptyHeading="No DeFi articles yet"
      emptyDescription="New DeFi analyses, protocol notes, and onchain market insights will be published here regularly."
      emptyIcon={Landmark}
      subcategories={[
        { name: 'Lending & TVL', icon: Landmark, keywords: ['lending', 'tvl', 'morpho', 'vault', 'borrow'] },
        { name: 'DEX & Perpetuals', icon: ArrowLeftRight, keywords: ['dex', 'swap', 'perpetual', 'perp', 'liquidity'] },
        { name: 'Tokenized Stocks', icon: LineChart, keywords: ['stock token', 'tokenized', 'etf', 'xstock', 'rwa'] },
        { name: 'Stablecoins', icon: Coins, keywords: ['stablecoin', 'usdc', 'usde', 'usdg', 'eurc'] },
      ]}
    />
  );
};

export default DeFi;
