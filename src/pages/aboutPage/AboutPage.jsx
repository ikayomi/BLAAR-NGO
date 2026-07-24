import React from 'react';
import Story from '../../components/About/Story/Story';
import AbtMission from '../../components/About/About-Mission/Abt-Mission';
import Team from '../../components/About/Team/Team';
import AbtCta from '../../components/About/About-Cta/Abt-Cta';
import Cta from '../../components/Home/Cta/Cta';

function AboutPage()  {
    return (
        <div>
            <Story/>
            <AbtMission/>
            <Team />
            <AbtCta/>
            <Cta/>
        </div>
    );
}

export default AboutPage;
