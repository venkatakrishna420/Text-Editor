'use client';

import React, { useEffect } from 'react';

const MentionsSuggestions = ({
    showMentions,
    mentionSuggestions,
    mentionIndex,
    onSelectMention,
    onMentionIndexChange,
    onHideMentions,
}) => {
    // Handle keyboard navigation for mentions
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (!showMentions || mentionSuggestions.length === 0) return;

            if (event.key === 'ArrowDown') {
                event.preventDefault();
                onMentionIndexChange((prev) =>
                    prev < mentionSuggestions.length - 1 ? prev + 1 : 0
                );
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                onMentionIndexChange((prev) =>
                    prev > 0 ? prev - 1 : mentionSuggestions.length - 1
                );
            } else if (event.key === 'Enter') {
                event.preventDefault();
                onSelectMention(mentionSuggestions[mentionIndex]);
            } else if (event.key === 'Escape') {
                onHideMentions();
            }
        };

        if (showMentions) {
            document.addEventListener('keydown', handleKeyDown);
            return () => document.removeEventListener('keydown', handleKeyDown);
        }
    }, [showMentions, mentionSuggestions, mentionIndex, onSelectMention, onMentionIndexChange, onHideMentions]);

    if (!showMentions || mentionSuggestions.length === 0) {
        return null;
    }

    return (
        <div className="mention-suggestions">
            {mentionSuggestions.map((mention, index) => (
                <div
                    key={mention.id}
                    className={`mention-suggestion-item ${index === mentionIndex ? 'active' : ''}`}
                    onClick={() => onSelectMention(mention)}
                >
                    {mention.name}
                </div>
            ))}
        </div>
    );
};

export default MentionsSuggestions;