
import React from 'react';
import { Trophy, Check, Lock, Skull, Heart, Star, User, Map, Book } from 'lucide-react';

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const ACHIEVEMENTS_LIST: Achievement[] = [
    { id: 'first_kill', title: 'First Time?', description: 'Get your 1st Kill', icon: <Skull size={20} /> },
    { id: 'first_unlock', title: 'Shiny and New!', description: 'Unlock your 1st Unit', icon: <Star size={20} /> },
    { id: 'fighter', title: 'Fighter', description: 'Get 10 Kills', icon: <SwordIcon /> },
    { id: 'assassin', title: 'Assassin!', description: 'Get 100 Kills', icon: <Skull size={20} className="text-red-500" /> },
    { id: 'resilient', title: 'Resilient', description: 'Win a game with less than 100 Base HP', icon: <Heart size={20} /> },
    { id: 'magical', title: 'It\'s very Magical, isn\'t it?', description: 'Unlock Magic Warrior & Magic Archer', icon: <Star size={20} className="text-purple-400" /> },
    { id: 'campaign_done', title: 'Campaign Completed!', description: 'Complete the Campaign (Lvl 50)', icon: <Trophy size={20} className="text-yellow-400" /> },
    { id: 'land_conqueror', title: 'Land Conqueror', description: 'Conquer your first Island in Map Mode', icon: <Map size={20} /> },
    { id: 'world_conqueror', title: 'World Conqueror', description: 'Conquer all non-secret islands', icon: <Map size={20} className="text-blue-400" /> },
    { id: 'brains', title: 'Braaaiiins', description: 'Unlock your first Zombie unit', icon: <User size={20} className="text-green-500" /> },
    { id: 'elf_event', title: 'Is it an Avatar or an Elf?', description: 'Complete the Elf Event', icon: <User size={20} className="text-blue-400" /> },
    { id: 'dead_event', title: 'I saw my life flash...', description: 'Complete the Dead Event', icon: <Skull size={20} className="text-purple-500" /> },
    { id: 'potion_event', title: 'I\'m feeling dizzy...', description: 'Complete the Potion Event', icon: <Book size={20} className="text-green-400" /> },
    { id: 'bombardment_event', title: 'Watch Your Step', description: 'Complete the Bombardment Event', icon: <Skull size={20} className="text-red-500" /> },
    { id: 'unique', title: 'It\'s Unique!', description: 'Create a Custom Character', icon: <User size={20} className="text-yellow-500" /> },
    { id: 'free_time', title: 'You have too much free time...', description: 'Survive 10 minutes in Survival Mode', icon: <Trophy size={20} className="text-red-500" /> },
    { id: 'five_chimes', title: '5 Chimes', description: 'Defeat 5 enemies with the Monk', icon: <SwordIcon /> },
];

function SwordIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" /><line x1="13" y1="19" x2="19" y2="13" /><line x1="16" y1="16" x2="20" y2="20" /><line x1="19" y1="21" x2="21" y2="19" /></svg>
    )
}

interface AchievementsModalProps {
    unlockedAchievements: Record<string, boolean>;
    onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ unlockedAchievements, onClose }) => {
    const unlockedCount = Object.values(unlockedAchievements).filter(Boolean).length;
    const totalCount = ACHIEVEMENTS_LIST.length;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in p-4">
            <div className="bg-slate-900 border-2 border-yellow-600 rounded-3xl w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl relative">
                
                {/* Header */}
                <div className="p-6 border-b border-slate-700 bg-slate-950/50 rounded-t-3xl flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-3xl font-black text-yellow-500 flex items-center gap-3">
                            <Trophy size={32} /> TROPHIES
                        </h2>
                        <p className="text-slate-400 text-sm mt-1 font-mono">
                            {unlockedCount} / {totalCount} Unlocked
                        </p>
                    </div>
                    <button onClick={onClose} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700 text-white">
                        <Check size={24} />
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ACHIEVEMENTS_LIST.map((achievement) => {
                            const isUnlocked = unlockedAchievements[achievement.id];
                            
                            return (
                                <div 
                                    key={achievement.id}
                                    className={`relative p-4 rounded-xl border-2 flex items-center gap-4 transition-all
                                        ${isUnlocked 
                                            ? 'bg-gradient-to-r from-yellow-900/20 to-slate-900 border-yellow-500/50 shadow-lg shadow-yellow-900/10' 
                                            : 'bg-slate-800/50 border-slate-700 opacity-60 grayscale'
                                        }
                                    `}
                                >
                                    {/* Icon Container */}
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-2
                                        ${isUnlocked ? 'bg-black border-yellow-500 text-yellow-400' : 'bg-slate-800 border-slate-600 text-slate-500'}
                                    `}>
                                        {isUnlocked ? achievement.icon : <Lock size={20} />}
                                    </div>

                                    <div className="flex-1">
                                        <h3 className={`font-bold text-lg ${isUnlocked ? 'text-yellow-100' : 'text-slate-400'}`}>
                                            {achievement.title}
                                        </h3>
                                        <p className="text-xs text-slate-400 font-medium">
                                            {achievement.description}
                                        </p>
                                    </div>

                                    {isUnlocked && (
                                        <div className="absolute top-2 right-2">
                                            <div className="bg-green-500/20 p-1 rounded-full">
                                                <Check size={12} className="text-green-400" strokeWidth={4} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};
