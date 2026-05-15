# 🏗️ Architecture & Feature Integration

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │  LogThought  │  │   Insights   │  │   Toolkit    │        │
│  │     Page     │  │     Page     │  │     Page     │        │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘        │
│         │                  │                  │                 │
└─────────┼──────────────────┼──────────────────┼─────────────────┘
          │                  │                  │
          ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVICE LAYER                              │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ voiceService │  │ crisisDetect │  │ patternAnalys│        │
│  │              │  │              │  │              │        │
│  │ • startListen│  │ • detectCrisis│ │ • analyzePatt│        │
│  │ • stopListen │  │ • getHelp    │  │ • generateIns│        │
│  │ • detectEmot │  │ • 3-tier     │  │ • trackTrends│        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ copingToolkit│  │  aiService   │  │  companion   │        │
│  │              │  │              │  │              │        │
│  │ • getRecomm  │  │ • getResponse│  │ • getGreeting│        │
│  │ • markAsUsed │  │ • fallback   │  │ • getCheckIn │        │
│  │ • learning   │  │ • contextAware│ │ • getPrompt  │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
          │                  │                  │
          ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                 │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ localStorage │  │  API Service │  │ Spring Boot  │        │
│  │              │  │              │  │   Backend    │        │
│  │ • thoughts   │  │ • CRUD ops   │  │              │        │
│  │ • toolkit    │  │ • REST calls │  │ • Database   │        │
│  │ • patterns   │  │              │  │ • Auth       │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Feature Integration Flow

### 1. Voice Journaling Flow
```
User clicks 🎤
    ↓
voiceService.startListening()
    ↓
Web Speech API transcribes
    ↓
Real-time text appears in textarea
    ↓
voiceService.detectEmotionFromVoice()
    ↓
Auto-selects mood (anxious/sad/happy/etc.)
    ↓
Triggers AI response
```

### 2. Crisis Detection Flow
```
User types text
    ↓
handleContentChange() called
    ↓
crisisDetection.detectCrisis(text)
    ↓
Analyzes for distress signals
    ↓
If crisis detected:
    ├─ Determine severity (low/medium/high)
    ├─ crisisDetection.getImmediateHelp()
    ├─ Display crisis resources
    ├─ Show grounding exercises
    └─ Apply crisis-mode styling (red pulsing border)
```

### 3. Pattern Analysis Flow
```
User logs 3+ thoughts
    ↓
Navigate to /insights
    ↓
patternAnalysis.analyzePatterns(thoughts)
    ↓
Analyze:
    ├─ Mood frequency
    ├─ Energy levels
    ├─ Trigger words
    └─ Time patterns
    ↓
Generate personalized insight
    ↓
Display visualizations
```

### 4. Coping Toolkit Flow
```
User selects mood
    ↓
copingToolkit.getRecommendations(mood)
    ↓
Filter by mood-appropriate categories
    ↓
Sort by effectiveness score
    ↓
Display top 3 techniques
    ↓
User tries technique
    ↓
User rates (Helped / Didn't Help)
    ↓
copingToolkit.markAsUsed(id, wasHelpful)
    ↓
Update effectiveness score
    ↓
Future recommendations adapt
```

### 5. AI Companion Flow
```
User types 30+ characters
    ↓
aiService.getResponse(text, mood, context)
    ↓
Check for crisis first
    ↓
If no crisis:
    ├─ Analyze mood
    ├─ Detect triggers (work/family/sleep)
    ├─ Select appropriate response
    └─ Add contextual advice
    ↓
Display in companion-response card
```

---

## Data Flow Diagram

```
┌─────────────┐
│    USER     │
└──────┬──────┘
       │
       ├─── Speaks ────────────────┐
       │                           ▼
       │                    ┌──────────────┐
       │                    │ voiceService │
       │                    └──────┬───────┘
       │                           │
       ├─── Types ─────────────────┼──────┐
       │                           │      │
       ▼                           ▼      ▼
┌──────────────┐          ┌──────────────┐ ┌──────────────┐
│  LogThought  │          │ crisisDetect │ │  aiService   │
│     Page     │          └──────┬───────┘ └──────┬───────┘
└──────┬───────┘                 │                │
       │                         │                │
       ├─── Saves ───────────────┼────────────────┤
       │                         │                │
       ▼                         ▼                ▼
┌──────────────┐          ┌──────────────┐ ┌──────────────┐
│     API      │          │ localStorage │ │  companion   │
└──────┬───────┘          └──────┬───────┘ └──────────────┘
       │                         │
       ▼                         ▼
┌──────────────┐          ┌──────────────┐
│   Backend    │          │patternAnalys │
└──────────────┘          └──────┬───────┘
                                 │
                                 ▼
                          ┌──────────────┐
                          │   Insights   │
                          │     Page     │
                          └──────────────┘
```

---

## Component Interaction Matrix

| Component | Uses | Provides |
|-----------|------|----------|
| **LogThought** | voiceService, crisisDetection, aiService, copingToolkit | User input, mood selection |
| **voiceService** | Web Speech API | Transcription, emotion detection |
| **crisisDetection** | NLP patterns | Crisis alerts, help resources |
| **aiService** | crisisDetection, companion | Contextual responses |
| **patternAnalysis** | localStorage, thoughts | Insights, trends, triggers |
| **copingToolkit** | localStorage | Recommendations, effectiveness |
| **Insights** | patternAnalysis | Visualizations, insights |
| **Toolkit** | copingToolkit | Technique list, ratings |

---

## State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    React Component State                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  LogThought Component:                                      │
│  ├─ content: string                                         │
│  ├─ mood: string                                            │
│  ├─ energyLevel: number                                     │
│  ├─ tags: string                                            │
│  ├─ companionMessage: string                                │
│  ├─ showResponse: boolean                                   │
│  ├─ isLoading: boolean                                      │
│  ├─ isListening: boolean  ← NEW                            │
│  └─ showCrisisHelp: boolean  ← NEW                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
          │                           │
          ▼                           ▼
┌──────────────────┐        ┌──────────────────┐
│  localStorage    │        │   API Backend    │
│                  │        │                  │
│ • thoughts[]     │        │ • GET /thoughts  │
│ • techniques[]   │        │ • POST /thought  │
│ • patterns       │        │ • PUT /thought   │
└──────────────────┘        └──────────────────┘
```

---

## Real-Time Processing Pipeline

```
User Input (Voice or Text)
    ↓
┌─────────────────────────────────────────┐
│         Input Processing Layer          │
├─────────────────────────────────────────┤
│ 1. Voice → Text (if voice)              │
│ 2. Emotion Detection                    │
│ 3. Crisis Detection                     │
└─────────────────┬───────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         Analysis Layer                  │
├─────────────────────────────────────────┤
│ 1. Mood Analysis                        │
│ 2. Trigger Detection                    │
│ 3. Context Building                     │
└─────────────────┬───────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         Response Layer                  │
├─────────────────────────────────────────┤
│ 1. AI Response Generation               │
│ 2. Toolkit Recommendations              │
│ 3. Reflective Questions                 │
└─────────────────┬───────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         UI Update Layer                 │
├─────────────────────────────────────────┤
│ 1. Display Response                     │
│ 2. Show Recommendations                 │
│ 3. Update State                         │
└─────────────────────────────────────────┘
```

---

## Learning System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                  Coping Toolkit Learning                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────┐
        │   User Rates Technique            │
        │   (Helped / Didn't Help)          │
        └───────────────┬───────────────────┘
                        │
                        ▼
        ┌───────────────────────────────────┐
        │   Update Effectiveness Score      │
        │   • +1 if helped                  │
        │   • -0.5 if didn't help           │
        │   • Track usage count             │
        └───────────────┬───────────────────┘
                        │
                        ▼
        ┌───────────────────────────────────┐
        │   Recommendation Algorithm        │
        │   score = effectiveness           │
        │         - (timesUsed × 0.1)       │
        │   (prevents over-recommending)    │
        └───────────────┬───────────────────┘
                        │
                        ▼
        ┌───────────────────────────────────┐
        │   Filter by Mood Category         │
        │   • anxious → breathing/grounding │
        │   • sad → movement/social         │
        │   • frustrated → movement         │
        └───────────────┬───────────────────┘
                        │
                        ▼
        ┌───────────────────────────────────┐
        │   Sort by Score & Return Top 3    │
        └───────────────────────────────────┘
```

---

## Privacy & Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      User's Browser                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────┐          │
│  │         Sensitive Data (Local Only)         │          │
│  ├─────────────────────────────────────────────┤          │
│  │ • Journal entries                           │          │
│  │ • Mood data                                 │          │
│  │ • Toolkit ratings                           │          │
│  │ • Pattern analysis results                  │          │
│  │                                             │          │
│  │ Storage: localStorage (never sent to server)│          │
│  └─────────────────────────────────────────────┘          │
│                                                             │
│  ┌─────────────────────────────────────────────┐          │
│  │         Optional Backend Sync               │          │
│  ├─────────────────────────────────────────────┤          │
│  │ • User preferences                          │          │
│  │ • Anonymous analytics (opt-in)              │          │
│  │ • Encrypted backup (future feature)         │          │
│  └─────────────────────────────────────────────┘          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Performance Optimization

```
┌─────────────────────────────────────────────────────────────┐
│                  Performance Strategy                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. Local-First Architecture                                │
│     • No API calls for core features                        │
│     • Instant responses                                     │
│     • Works offline                                         │
│                                                             │
│  2. Lazy Loading                                            │
│     • Routes loaded on demand                               │
│     • Heavy components split                                │
│                                                             │
│  3. Debouncing                                              │
│     • AI responses after 30 chars                           │
│     • Pattern analysis on demand                            │
│                                                             │
│  4. Caching                                                 │
│     • localStorage for persistence                          │
│     • Memoized calculations                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Scalability Considerations

### Current (MVP)
- Local storage (5-10MB limit)
- Client-side processing
- Single user

### Future (Scale)
```
┌─────────────────────────────────────────────────────────────┐
│                    Scalable Architecture                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Frontend (React)                                           │
│      ↓                                                      │
│  CDN (CloudFront)                                           │
│      ↓                                                      │
│  Load Balancer                                              │
│      ↓                                                      │
│  API Gateway                                                │
│      ↓                                                      │
│  Microservices:                                             │
│  ├─ Auth Service                                            │
│  ├─ Journal Service                                         │
│  ├─ Analysis Service                                        │
│  ├─ AI Service                                              │
│  └─ Crisis Service                                          │
│      ↓                                                      │
│  Database (PostgreSQL + Redis)                              │
│      ↓                                                      │
│  S3 (Encrypted backups)                                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Testing Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                      Test Pyramid                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ┌─────────────┐                          │
│                    │   E2E Tests │                          │
│                    │  (Cypress)  │                          │
│                    └─────────────┘                          │
│                  ┌───────────────────┐                      │
│                  │ Integration Tests │                      │
│                  │  (React Testing)  │                      │
│                  └───────────────────┘                      │
│              ┌─────────────────────────────┐                │
│              │      Unit Tests             │                │
│              │  (Jest + TypeScript)        │                │
│              └─────────────────────────────┘                │
│                                                             │
│  Key Test Cases:                                            │
│  • Voice input transcription                                │
│  • Crisis detection accuracy                                │
│  • Pattern analysis correctness                             │
│  • Toolkit recommendation logic                             │
│  • AI response generation                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

**This architecture demonstrates:**
- ✅ Modular design
- ✅ Separation of concerns
- ✅ Scalability considerations
- ✅ Privacy-first approach
- ✅ Performance optimization
- ✅ Real-world production readiness
