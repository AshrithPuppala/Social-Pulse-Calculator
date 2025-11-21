import React from 'react';
import { SocialPost } from '../types';
import { ThumbsUp, MessageCircle, Share2 } from 'lucide-react';

interface PostCardProps {
  post: SocialPost;
  sideColor: 'indigo' | 'rose' | 'slate';
}

export const PostCard: React.FC<PostCardProps> = ({ post, sideColor }) => {
  const colorClasses = {
    indigo: 'border-indigo-500/30 bg-indigo-950/20 hover:border-indigo-500/50',
    rose: 'border-rose-500/30 bg-rose-950/20 hover:border-rose-500/50',
    slate: 'border-slate-500/30 bg-slate-900/20 hover:border-slate-500/50'
  };

  return (
    <div className={`p-4 rounded-xl border ${colorClasses[sideColor]} transition-all duration-300 mb-4 backdrop-blur-sm`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white 
            ${sideColor === 'indigo' ? 'bg-indigo-600' : sideColor === 'rose' ? 'bg-rose-600' : 'bg-slate-600'}`}>
            {post.author.substring(0, 2).toUpperCase()}
          </div>
          <div className="text-sm font-medium text-slate-200">u/{post.author}</div>
        </div>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
          {post.platform}
        </span>
      </div>
      
      <p className="text-slate-300 text-sm mb-4 leading-relaxed">
        "{post.content}"
      </p>
      
      <div className="flex items-center space-x-4 text-slate-500 text-xs">
        <div className="flex items-center space-x-1 hover:text-slate-300 cursor-pointer">
          <ThumbsUp size={14} />
          <span>{post.likes}</span>
        </div>
        <div className="flex items-center space-x-1 hover:text-slate-300 cursor-pointer">
          <MessageCircle size={14} />
          <span>Reply</span>
        </div>
        <div className="flex items-center space-x-1 hover:text-slate-300 cursor-pointer">
          <Share2 size={14} />
          <span>Share</span>
        </div>
      </div>
    </div>
  );
};
