import React, {useEffect} from "react";
import {usePage} from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import {BulletsByType, CareerStage, CvUser, FreeTextByType, KnowledgeByType, PersonalData} from "@/types/cv-content";
import CvContentPersonalData from "@/components/cirec/CvContentPersonalData";
import CvContentKnowledge from "@/components/cirec/CvContentKnowledge";
import CvContentCareerStage from "@/components/cirec/CvContentCareerStage";
import CvContentBullets from "@/components/cirec/CvContentBullets";
import CvContentFreeText from "@/components/cirec/CvContentFreeText";
import PrintPageFooter from "@/components/cirec/PrintPageFooter";
import CvContentFootnote from "@/components/cirec/CvContentFootnote";

type PageProps = {
    pageTitle: string;
    cvUser: CvUser;
    personalData: PersonalData[];
    freeTextByType: FreeTextByType;
    knowledgeByType: KnowledgeByType;
    bulletsByType: BulletsByType;
    careerStages: CareerStage[];
};

/**
 * Renders the Index component, which displays a curriculum vitae (CV) layout with various sections
 * including personal data, knowledge, career stages, languages, interests, and free text sections.
 * The page's title is dynamically updated based on the `pageTitle` and `cvUser.name` properties from the props.
 *
 * @return {JSX.Element} A React component that represents the structure and content of a CV webpage.
 */
export default function Index() {
    const {props} = usePage<PageProps>();

    useEffect(() => {
        document.title = `${props.pageTitle} - ${props.cvUser.name}`;
    }, [props.pageTitle, props.cvUser]);

    return (
        <AppLayout>
            <div className="page-background"></div>
            <CvContentPersonalData cvUserName={props.cvUser.name} personalData={props.personalData} freetext={props.freeTextByType.introduction}/>
            <CvContentKnowledge knowledge={props.knowledgeByType.major} headline="Kenntnisse"/>
            <CvContentCareerStage careerStages={props.careerStages} headline={"Beruflicher Werdegang"}/>
            <CvContentBullets bullets={props.bulletsByType.language} headline={"Sprachen"}/>
            <CvContentBullets bullets={props.bulletsByType.interest} headline={"Interessen"}/>
            <CvContentKnowledge knowledge={props.knowledgeByType.minor} headline="Weitere Kenntnisse"/>
            <CvContentFreeText freetext={props.freeTextByType.education} headline="Mein Weg in die Softwareentwicklung"/>
            <CvContentFreeText freetext={props.freeTextByType.footnote} headline="Mein Weg in die Softwareentwicklung"/>
            <CvContentFootnote/>
            <PrintPageFooter cvUserName={props.cvUser.name}/>
        </AppLayout>
    );
}
