/*** REFERENCES ***/

// Database for citations (make sure to include punctuation at end of each property, and exclude space at end/beginning of each property)
const unformatted = [
    // AI research & educational sources
    [
        {
            preEm: '“Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.”',
            em: 'U.S. Department of Education, Office of Educational Technology,',
            postEm: 'May 2023, www2.ed.gov/documents/ai-report/ai-report.pdf.'
        },
        {
            preEm: '“Effective Prompts for AI: The Essentials.”',
            em: 'MIT Sloan Teaching & Learning Technologies,',
            postEm: '10 Oct. 2024, mitsloanedtech.mit.edu/ai/basics/effective-prompts.'
        },
        {
            preEm: '“Guidance for Generative AI in Education and Research.”',
            em: 'United Nations Educational, Scientific and Cultural Organization (UNESCO),',
            postEm: '2023, doi.org/10.54675/EWZM9535.'
        },
        {
            preEm: '“What Is a Large Language Model (LLM)?”',
            em: 'Stanford University Human-Centered Artificial Intelligence (HAI),',
            postEm: 'hai.stanford.edu/ai-definitions/what-is-a-llm. Accessed 23 Nov. 2026.'
        }
    ],

    // Typography & visual assets
    [
        {
            preEm: 'Indian Type Foundry, and Jonny Pinhorn. “Poppins Font Family.”',
            em: 'Google Fonts,',
            postEm: 'fonts.google.com/specimen/Poppins. Accessed 23 Nov. 2026.'
        }
    ],

    // Code & framework documentation
    [
        {
            preEm: '“jQuery API Documentation.”',
            em: 'OpenJS Foundation,',
            postEm: 'api.jquery.com. Accessed 23 Nov. 2026.'
        },
        {
            preEm: '“Window: localStorage Property.”',
            em: 'MDN Web Docs,',
            postEm: 'Mozilla, developer.mozilla.org/en-US/docs/Web/API/Window/localStorage. Accessed 23 Nov. 2026.'
        }
    ]
];

// Store formatted citations
let formatted = [];

// Format each works cited entry into MLA 9th edition citation format
for (let topicNum = 0; topicNum < unformatted.length; topicNum++) {
    let topic = unformatted[topicNum];
    let citations = [];
    for (let entryNum = 0; entryNum < topic.length; entryNum++) {
        let entry = topic[entryNum];
        citations.push(`<p>${entry.preEm} <em>${entry.em}</em> ${entry.postEm}</p><br>`);
    };

    // Convert array to string to prevent extra trailing comma
    formatted.push(citations.join(""));
};

// Populate formatted references in current topic section
for (let topicNum = 0; topicNum < formatted.length; topicNum++) {
    document.querySelector(`#references${topicNum}`).innerHTML = `${formatted[topicNum]}`;
}