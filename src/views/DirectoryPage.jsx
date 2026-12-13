import React, { useState, useEffect } from 'react';

import { Clock, Network, BookCopy, GitFork, Book, Globe } from 'lucide-react';
import dynamic from 'next/dynamic';
import PageHeader from '../components/PageHeader';
import * as s from './DirectoryPage.css.ts';

const makeToolLoader = (title, text) => {
    const ToolLoading = () => (
        <div className={s.placeholder}>
            <h2 className={s.placeholderTitle}>{title}</h2>
            <p className={s.placeholderText}>{text}</p>
        </div>
    );
    return ToolLoading;
};

const Timeline = dynamic(() => import('../components/Timeline'), {
    ssr: false,
    loading: makeToolLoader('Loading Timeline…', 'Fetching historical events.'),
});

const ConceptMapper = dynamic(() => import('../components/AIFeatures/ConceptMapper'), {
    ssr: false,
    loading: makeToolLoader('Loading Concept Map…', 'Preparing interactive concept graph.'),
});

const Bibliography = dynamic(() => import('../components/AIFeatures/Bibliography'), {
    ssr: false,
    loading: makeToolLoader('Loading Bibliography…', 'Opening cross-source search.'),
});

const CrossReferences = dynamic(() => import('../components/AIFeatures/CrossReferences'), {
    ssr: false,
    loading: makeToolLoader('Loading Cross-References…', 'Preparing textual references.'),
});

const MarxistGlossary = dynamic(() => import('../components/AIFeatures/MarxistGlossary'), {
    ssr: false,
    loading: makeToolLoader('Loading Glossary…', 'Fetching Marxist definitions.'),
});

const RealisticGlobe = dynamic(() => import('../components/Globe/RealisticGlobe'), {
    ssr: false,
    loading: makeToolLoader('Loading Globe…', 'Preparing 3D Earth visualization.'),
});

const VALID_TABS = ['concepts', 'bibliography', 'references', 'glossary', 'timeline', 'globe'];

class ToolErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Directory tool failed to render:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className={s.placeholder}>
                    <h2 className={s.placeholderTitle}>This tool could not be displayed</h2>
                    <p className={s.placeholderText}>
                        Try switching to another tool or reloading the page.
                    </p>
                </div>
            );
        }
        return this.props.children;
    }
}

const DirectoryPage = () => {
    const [activeTab, setActiveTab] = useState(null);

    useEffect(() => {
        const syncFromHash = () => {
            const nextHash = window.location.hash.replace('#', '');
            if (VALID_TABS.includes(nextHash)) {
                setActiveTab(nextHash);
            }
        };

        syncFromHash();
        window.addEventListener('hashchange', syncFromHash);
        return () => window.removeEventListener('hashchange', syncFromHash);
    }, []);

    const tools = [
        { id: 'concepts', name: 'Concept Mapping', icon: Network, description: 'Visualize connections between key Marxist concepts.' },
        { id: 'bibliography', name: 'Bibliography', icon: BookCopy, description: 'Search across glossary, study, theory, and library in one query.' },
        { id: 'references', name: 'Cross-Textual References', icon: GitFork, description: 'Find links and references between different texts.' },
        { id: 'glossary', name: 'Marxist Glossary', icon: Book, description: 'Look up definitions of key Marxist terms.' },
    ];

    const toggleTimeline = () => {
        setActiveTab(activeTab === 'timeline' ? null : 'timeline');
    };

    return (
        <div className={s.page}>
            <main className={s.main}>
                <PageHeader
                    kicker="Community"
                    title="Research Directory"
                    note="Browse and connect with other members of the platform."
                />

                <div className={s.layout}>
                    <div className={s.sidebar}>
                        {tools.map((tool) => (
                            <button
                                key={tool.id}
                                onClick={() => setActiveTab(tool.id)}
                                className={`${s.toolCard} ${activeTab === tool.id ? s.toolCardActive : ''}`}
                            >
                                <div className={s.toolRow}>
                                    <div className={`${s.toolIconWrap} ${activeTab === tool.id ? s.toolIconWrapActive : ''}`}>
                                        <tool.icon size={22} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 className={`${s.toolName} ${activeTab === tool.id ? s.toolNameActive : ''}`}>{tool.name}</h3>
                                        <p className={s.toolDesc}>{tool.description}</p>
                                    </div>
                                </div>
                                <div className={`${s.toolAccent} ${activeTab === tool.id ? s.toolAccentActive : ''}`} />
                            </button>
                        ))}

                        <button
                            onClick={toggleTimeline}
                            className={`${s.timelineBtn} ${activeTab === 'timeline' ? s.timelineBtnActive : ''}`}
                        >
                            <Clock size={22} className={activeTab === 'timeline' ? s.timelineIconActive : s.timelineIcon} />
                            <span>{activeTab === 'timeline' ? 'Close Timeline' : 'Historical Timeline'}</span>
                        </button>

                        <button
                            onClick={() => setActiveTab(activeTab === 'globe' ? null : 'globe')}
                            className={`${s.timelineBtn} ${activeTab === 'globe' ? s.timelineBtnActive : ''}`}
                        >
                            <Globe size={22} className={activeTab === 'globe' ? s.timelineIconActive : s.timelineIcon} />
                            <span>{activeTab === 'globe' ? 'Close Globe' : '3D Earth Globe'}</span>
                        </button>
                    </div>

                    <div className={s.contentArea}>
                        <ToolErrorBoundary key={activeTab || 'none'}>
                            {activeTab === 'timeline' ? (
                                <Timeline />
                            ) : activeTab === 'globe' ? (
                                <RealisticGlobe />
                            ) : activeTab === 'concepts' ? (
                                <ConceptMapper />
                            ) : activeTab === 'bibliography' ? (
                                <Bibliography />
                            ) : activeTab === 'references' ? (
                                <CrossReferences />
                            ) : activeTab === 'glossary' ? (
                                <MarxistGlossary />
                            ) : (
                                <div className={s.placeholder}>
                                    <h2 className={s.placeholderTitle}>Select a Tool</h2>
                                    <p className={s.placeholderText}>Choose a research tool from the left to get started.</p>
                                </div>
                            )}
                        </ToolErrorBoundary>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DirectoryPage;
