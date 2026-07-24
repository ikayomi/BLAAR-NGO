import React from 'react';
import ProHero from '../../components/Program/Program-Hero/Pro-Hero';
import ProLayout from '../../components/Program/Program-body-layout/Pro-layout';
import PStats from '../../components/Program/Program-stats/P-Stats';
import Cta from '../../components/Home/Cta/Cta'

const ProgramPage = () => {
    return (
        <div>
            <ProHero />
            <ProLayout />
            <PStats />
            <Cta />
        </div>
    );
}

export default ProgramPage;
