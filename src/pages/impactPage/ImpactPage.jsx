import React from 'react';
import Impact from '../../components/Impact/Impact-Hero/Impact';
import ProImpact from '../../components/Impact/Program-Impact/Pro-Impact';
import ImpGallery from '../../components/Impact/Impact-Gallery/Imp-Gallery';
import Testimonial from '../../components/Impact/Testimonial/Testimonial';
import AbtCta from '../../components/About/About-Cta/Abt-Cta';
import Cta from '../../components/Home/Cta/Cta';
const ImpactPage = () => {
    return (
        <div>
            <Impact />
            <ProImpact />
            <ImpGallery />
            <Testimonial />
              <AbtCta />
              <Cta />
        </div>
    );
}

export default ImpactPage;
