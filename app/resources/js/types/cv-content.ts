export type CvUser = {
    name: string;
}

export type PersonalData = {
    id: number;
    type: string;
    content: string;
    icon: string;
    popup_content: string;
};

export type FreeText = {
    id: number;
    type: string;
    content: string;
}

export type FreeTextByType = {
    introduction: FreeText;
    education: FreeText;
    footnote: FreeText;
}

export type Knowledge = {
    id: number;
    type: string;
    content: string;
    rating: number;
    popup_content: string;
};

export type KnowledgeByType = {
    major: Knowledge[];
    minor: Knowledge[];
}

export type Bullet = {
    id: number;
    content: string;
    popup_content: string;
}

export type BulletsByType = {
    language: Bullet[];
    interest: Bullet[];
}

export type CareerStage = {
    id: number;
    period: string;
    title: string;
    subtitle: string;
    popup_content: string;
    bullets: Bullet[];
}
