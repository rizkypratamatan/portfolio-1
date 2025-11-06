type Type = {
    dark: boolean;
    src: string;
    text: string[];
    title: string;
};

const Experiences: Type[] = [
    {
        dark: false,
        src: '/images/avatar.png',
        text: [
            'React Expert',
            'Precise Website Implementation',
            'TypeScript Proficiency',
            'Clean, Maintainable Code',
            'Responsive Website Development',
            'UI Design Proficiency (Figma)'
        ],
        title: 'Working With Me'
    },
    {
        dark: true,
        src: '/images/avatar-default.png',
        text: [
            'Basic React Knowledge',
            'Inconsistent Design Translation',
            'Little to No TypeScript Knowledge',
            'Unstructured Code',
            'Inconsistent Responsiveness',
            'No Design Skills'
        ],
        title: 'Another Talent'
    }
];

export default Experiences;
