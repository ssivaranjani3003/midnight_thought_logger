import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoodSelector } from '../components/MoodSelector';
import { api } from '../services/api';
import { companion } from '../services/companion';
import { aiService } from '../services/aiService';
import { voiceService } from '../services/voiceService';
import { crisisDetection } from '../services/crisisDetection';
import { copingToolkit } from '../services/copingToolkit';
import './LogThought.css';

export const LogThought = () => {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [energyLevel, setEnergyLevel] = useState(3);
  const [tags, setTags] = useState('');
  const [companionMessage, setCompanionMessage] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showCrisisHelp, setShowCrisisHelp] = useState(false);
  const navigate = useNavigate();

  const thoughts = api.getThoughts();
  const greeting = companion.getContextualGreeting();
  const checkIn = thoughts.length > 0 ? companion.getCheckIn(thoughts[0]) : '';

  const handleMoodChange = async (selectedMood: string) => {
    setMood(selectedMood);
    if (content.length > 20) {
      setIsLoading(true);
      try {
        const response = await aiService.getResponse(content, selectedMood);
        setCompanionMessage(response);
        setShowResponse(true);
      } catch (error: any) {
        console.error('AI Error:', error);
        setCompanionMessage(`Unable to get AI response: ${error.message}`);
        setShowResponse(true);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleContentChange = async (value: string) => {
    setContent(value);
    
    const crisis = crisisDetection.detectCrisis(value);
    if (crisis.isCrisis) {
      setShowCrisisHelp(true);
      setCompanionMessage(crisisDetection.getImmediateHelp(crisis.severity));
      setShowResponse(true);
      return;
    }
    
    if (mood && value.length > 30) {
      setIsLoading(true);
      try {
        const response = await aiService.getResponse(value, mood);
        setCompanionMessage(response);
        setShowResponse(true);
      } catch (error: any) {
        console.error('AI Error:', error);
        setCompanionMessage(`Unable to get AI response: ${error.message}`);
        setShowResponse(true);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      voiceService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      voiceService.startListening(
        (text) => {
          setContent(text);
          if (!mood) {
            const detectedMood = voiceService.detectEmotionFromVoice(text);
            setMood(detectedMood);
          }
        },
        () => setIsListening(false)
      );
    }
  };

  const handleSubmit = async () => {
    if (!content || !mood) {
      alert('Please enter a thought and select a mood');
      return;
    }
    const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);
    api.createThought(content, mood, energyLevel, tagArray);
    
    setIsLoading(true);
    try {
      const closingMessage = await aiService.getResponse(
        `I just logged this thought: ${content}`,
        mood,
        'closing message'
      );
      setCompanionMessage(closingMessage);
      setShowResponse(true);
    } catch (error: any) {
      console.error('AI Error:', error);
      setCompanionMessage('Thought saved! Take care of yourself.');
      setShowResponse(true);
    } finally {
      setIsLoading(false);
    }
    
    setTimeout(() => {
      setContent('');
      setMood('');
      setEnergyLevel(3);
      setTags('');
      setShowResponse(false);
      navigate('/history');
    }, 3000);
  };

  return (
    <div className="container">
      {!aiService.isConfigured() && (
        <div className="ai-notice">
          <p>💡 Add your Google Gemini API key in aiService.ts for real-time AI responses</p>
          <p style={{ fontSize: '0.9em', marginTop: '5px' }}>Get free key: <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">makersuite.google.com</a></p>
        </div>
      )}

      <div className="companion-greeting">
        <p className="greeting-text">{greeting}</p>
        {checkIn && <p className="checkin-text">{checkIn}</p>}
      </div>

      <div className="card">
        <h2>What's on your mind tonight?</h2>
        <div style={{ position: 'relative' }}>
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Write or speak your thoughts..."
          />
          <button
            onClick={toggleVoiceInput}
            style={{
              position: 'absolute',
              right: '10px',
              bottom: '10px',
              background: isListening ? '#ff4444' : 'var(--primary)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              fontSize: '20px'
            }}
            title={isListening ? 'Stop recording' : 'Start voice input'}
          >
            {isListening ? '⏹️' : '🎤'}
          </button>
        </div>
        <MoodSelector selected={mood} onSelect={handleMoodChange} />
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--primary)' }}>
            Energy Level: {energyLevel}/5
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
        
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma-separated, e.g., work, family, goals)"
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            border: 'none',
            background: 'var(--bg-dark)',
            color: 'var(--text-light)',
            marginBottom: '15px'
          }}
        />
        
        {isLoading && (
          <div className="companion-response loading">
            <div className="companion-icon">💙</div>
            <p className="companion-text">Listening...</p>
          </div>
        )}
        
        {showResponse && companionMessage && !isLoading && (
          <div className={`companion-response ${showCrisisHelp ? 'crisis-mode' : ''}`}>
            <div className="companion-icon">{showCrisisHelp ? '🚨' : '💙'}</div>
            <p className="companion-text" style={{ whiteSpace: 'pre-line' }}>{companionMessage}</p>
          </div>
        )}
        
        <button className="btn-primary full-width" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Log Thought'}
        </button>
      </div>

      {mood && (
        <div className="reflection-prompts">
          <p className="prompt-label">Reflection prompt:</p>
          <p className="prompt-text">{companion.getReflectivePrompt()}</p>
        </div>
      )}

      {mood && (
        <div className="card" style={{ marginTop: '20px' }}>
          <h3 style={{ color: 'var(--primary)' }}>🧰 Recommended Coping Techniques</h3>
          <div style={{ display: 'grid', gap: '15px', marginTop: '15px' }}>
            {copingToolkit.getRecommendations(mood).map(technique => (
              <div key={technique.id} style={{
                padding: '15px',
                background: 'var(--bg-dark)',
                borderRadius: '10px',
                borderLeft: '3px solid var(--accent)'
              }}>
                <h4 style={{ color: 'var(--accent)', marginBottom: '8px', fontSize: '1em' }}>
                  {technique.name}
                </h4>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9em', lineHeight: '1.5' }}>
                  {technique.description}
                </p>
                {technique.effectiveness > 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8em', marginTop: '8px' }}>
                    ⭐ Effectiveness: {technique.effectiveness}/10
                  </p>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/toolkit')}
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              background: 'var(--bg-dark)',
              color: 'var(--primary)',
              border: '1px solid var(--primary)',
              borderRadius: '8px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            View Full Toolkit →
          </button>
        </div>
      )}
    </div>
  );
};
