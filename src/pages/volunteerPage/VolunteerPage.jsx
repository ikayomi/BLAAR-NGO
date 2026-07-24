import React from 'react';
import VolHero from '../../components/Volunteer/Vol-Hero/VolHero';
import VolWhy from '../../components/Volunteer/Vol-Why/VolWhy';
import VolOpp from '../../components/Volunteer/Vol-Opportunities/VolOpp';
import VolStats from '../../components/Volunteer/Vol-Stats/VolStats';
import VolForm from '../../components/Volunteer/Vol-Form/VolForm';
import Cta from '../../components/Home/Cta/Cta'

const VolunteerPage = () => {
    return (
        <div>
            <VolHero />
            <VolWhy/>
            <VolOpp />
            <VolStats />
            <VolForm />
            <Cta />
        </div>
    );
}

export default VolunteerPage;
