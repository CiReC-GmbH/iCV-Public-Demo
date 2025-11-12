import React from "react";
import {CareerStage} from "@/types/cv-content";
import CvBullet from "@/components/cirec/CvBullet";

/**
 * Renders the career stages content within a structured layout.
 * Displays the headline and a list of career stages, including details such as period, title, subtitle, and associated bullets.
 *
 * @param {Object} params - The input parameters for the component.
 * @param {CareerStage[]} params.careerStages - An array of career stage objects containing period, title, subtitle, and bullet points.
 * @param {string} params.headline - The headline text displayed at the top of the content.
 * @return {JSX.Element} A React functional component rendering the career stages layout.
 */
export default function CvContentCareerStage({careerStages, headline}: { careerStages: CareerStage[]; headline: string }) {
    return (
        <div className="page-block">
            {/* Headline */}
            <div className="page-row">
                <div className="col-left"></div>
                <div className="col-right">
                    <div className="fs-h2">{headline}</div>
                </div>
            </div>
            {/* Career Stages */}
            {careerStages.map((data, index) => (
                <div key={`career-stage-${data.id}`} className="page-row">
                    <div className="col-left text-center fs-h3"><b>{data.period}</b></div>
                    <div className="col-right pad-10b">
                        <div className="fs-h3"><b>{data.title}</b></div>
                        <div className="fs-subtitle pad-5b">{data.subtitle}</div>
                        {/* Bullet Points */}
                        {data.bullets.map((bullet, index) => (
                            <CvBullet key={`career-stage-${data.id}-${index}`} bullet={bullet}/>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
