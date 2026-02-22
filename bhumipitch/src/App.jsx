import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import HowItWorks from './sections/HowItWorks';
import Ecosystem from './sections/Ecosystem';
import Revenue from './sections/Revenue';
import Market from './sections/Market';
import TargetCustomers from './sections/TargetCustomers';
import CompetitiveAdvantage from './sections/CompetitiveAdvantage';
import GoToMarket from './sections/GoToMarket';
import Traction from './sections/Traction';
import Financials from './sections/Financials';
import UseOfFunds from './sections/UseOfFunds';
import Funding from './sections/Funding';
import Story from './sections/Story';
import Investment from './sections/Investment';
import ScrollToTop from './components/ScrollToTop';
import ImpactCalculator from './sections/ImpactCalculator';

// New Sections
import Team from './sections/Team';
import Tokenomics from './sections/Tokenomics';
import Impact from './sections/Impact';
import Confidence from './sections/Confidence';
import Closing from './sections/Closing';

function App() {
  return (
    <LanguageProvider>
      <Layout>
        <Hero />
        <ImpactCalculator />
        <Story />
        <Team />
        <Problem />
        <Solution />
        <HowItWorks />
        <Tokenomics />
        <Revenue />
        <Traction />
        <Confidence />
        <Impact />
        <Market />
        <CompetitiveAdvantage />
        <Closing />
        <ScrollToTop />

        {/* Hidden / Optional Sections */}
        {/* <Ecosystem /> */}
        {/* <TargetCustomers /> */}
        {/* <GoToMarket /> */}
        {/* <Financials /> */}
        {/* <UseOfFunds /> */}
        <Funding />
        {/* <Investment /> */}
      </Layout>
    </LanguageProvider>
  );
}

export default App;
