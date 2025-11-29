import React, { useState, useEffect } from 'react';
import { X, Copy, Send, ExternalLink, Check, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Prompt {
    id: string | number;
    title: string;
    content: string;
    tags: string[];
    author: string;
}

interface PromptModalProps {
    prompt: Prompt;
    onClose: () => void;
    onPublish: (updatedPrompt: Prompt) => void;
}

const PromptModal: React.FC<PromptModalProps> = ({ prompt, onClose, onPublish }) => {
    const [content, setContent] = useState(prompt.content);
    const [isEditing, setIsEditing] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setContent(prompt.content);
    }, [prompt]);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handlePublish = () => {
        onPublish({ ...prompt, content });
        setIsEditing(false);
    };

    const handleRedirect = (platform: 'gemini' | 'chatgpt' | 'claude') => {
        const encoded = encodeURIComponent(content);
        let url = '';

        switch (platform) {
            case 'gemini':
                url = 'https://gemini.google.com/app';
                navigator.clipboard.writeText(content);
                break;
            case 'chatgpt':
                url = `https://chatgpt.com/?q=${encoded}`;
                break;
            case 'claude':
                url = `https://claude.ai/new?q=${encoded}`;
                break;
        }

        window.open(url, '_blank');
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-zinc-900/50">
                    <h2 className="text-2xl font-bold text-zinc-100">{prompt.title}</h2>
                    <button onClick={onClose} className="text-zinc-400 hover:text-zinc-100 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto flex-1">
                    {isEditing ? (
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full h-64 bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 text-zinc-300 focus:outline-none focus:border-zinc-600 resize-none font-mono text-sm leading-relaxed"
                        />
                    ) : (
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 text-zinc-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                            {content}
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 flex flex-col gap-4">

                    <div className="flex items-center justify-between gap-4">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="flex items-center px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium transition-colors border border-zinc-700"
                            >
                                <Edit2 className="w-4 h-4 mr-2" />
                                {isEditing ? 'Cancel Edit' : 'Edit Prompt'}
                            </button>

                            {isEditing && (
                                <button
                                    onClick={handlePublish}
                                    className="flex items-center px-4 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-sm font-medium transition-colors"
                                >
                                    <Send className="w-4 h-4 mr-2" />
                                    Publish Edit
                                </button>
                            )}
                        </div>

                        <button
                            onClick={handleCopy}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${copied
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700'
                                }`}
                        >
                            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                            {copied ? 'Copied!' : 'Copy Text'}
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-800">
                        <button
                            onClick={() => handleRedirect('gemini')}
                            className="flex items-center justify-center px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-sm font-medium transition-all group"
                        >
                            <ExternalLink className="w-4 h-4 mr-2 opacity-70 group-hover:opacity-100" />
                            Gemini
                        </button>
                        <button
                            onClick={() => handleRedirect('chatgpt')}
                            className="flex items-center justify-center px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-sm font-medium transition-all group"
                        >
                            <ExternalLink className="w-4 h-4 mr-2 opacity-70 group-hover:opacity-100" />
                            ChatGPT
                        </button>
                        <button
                            onClick={() => handleRedirect('claude')}
                            className="flex items-center justify-center px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-sm font-medium transition-all group"
                        >
                            <ExternalLink className="w-4 h-4 mr-2 opacity-70 group-hover:opacity-100" />
                            Claude
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default PromptModal;
