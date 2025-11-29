import React from 'react';
import { Tag } from 'lucide-react';

interface Prompt {
    id: string;
    title: string;
    content: string;
    tags: string[];
    author: string;
}

interface PromptCardProps {
    prompt: Prompt;
    onClick: () => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 cursor-pointer hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {prompt.title}
                </h3>

                <p className="text-gray-400 text-sm line-clamp-3 mb-4 font-light leading-relaxed">
                    {prompt.content}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {prompt.tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/5"
                        >
                            <Tag className="w-3 h-3 mr-1 opacity-70" />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PromptCard;
