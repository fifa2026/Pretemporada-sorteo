
import React from 'react';
import { Team } from '../types';
import { FLAG_BASE_URL } from '../constants';

interface TeamCardProps {
  team: Team;
  isRevealing?: boolean;
}

const TeamCard: React.FC<TeamCardProps> = ({ team, isRevealing = true }) => {
  return (
    <div className={`
      flex items-center space-x-2 p-1.5 rounded-lg border border-amber-900/40 bg-neutral-900/80 backdrop-blur-md
      transition-all duration-700 transform hover:border-amber-500/50
      ${isRevealing ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}
    `}>
      <div className="w-8 h-5 flex-shrink-0 overflow-hidden rounded shadow-[0_0_5px_rgba(0,0,0,0.5)] border border-neutral-800">
        <img 
          src={`${FLAG_BASE_URL}/${team.flagCode}.png`} 
          alt={team.name} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-grow min-w-0">
        <p className="text-amber-50 font-bold text-[10px] uppercase tracking-tighter truncate leading-none">{team.name}</p>
      </div>
    </div>
  );
};

export default TeamCard;
