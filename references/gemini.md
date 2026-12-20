# Gemini handoff

Produce one complete prompt for each requested episode. Write the actual prompt in the creator's requested language, normally Indonesian. The English template below specifies what to ask Gemini for. Replace every bracketed field with concrete facts from the brief, even if Gemini is starting a new chat. Use the previous episode's actual handoff when available. Identify planned continuity as provisional. Keep spoilers outside the character's knowledge.

## Copy-ready prompt structure

> Write only episode [number] of [count] of [series], titled “[title]”. The screen duration is [seconds]. Use natural spoken [language] for [audience and tone]. Return a script and production guide. Leave video production and voice recording to the creator.
>
> Follow [world rules, geography, cast and design identifiers]. Begin at [exact place, story time, positions, eye lines, objects, emotional state and incoming sound]. Respect [known facts, unanswered questions and information that must stay hidden]. Follow [actions, decisions, discoveries and consequences]. End on [physical state, final image, sound and next action]. For the finale, resolve [promises made to the audience].
>
> Plan roughly four fifths of spoken time as first-person narration and one fifth as short, purposeful exchanges. Use [approved point of view and speaker roster]. Give the listener time to react. Let silent action carry information. Do not make a character say a line already conveyed by narration.
>
> Return these five sections in order.
>
> **1. Recording copy.** Give the narrator and each speaking character a separate section. Use short, stable cue IDs and speaker headings outside each copyable block. Inside the block include only words to record, with no names used as labels, timestamps, acting notes, sound effects, stage directions or markup. Preserve the sequence of cues within each voice. Keep inner narration and spoken dialogue separate even for the same protagonist.
>
> **2. Master cue sheet.** In playback order list cue ID, screen in/out, speaker ID, narration/dialogue/silence, exact opening words (up to three), delivery, intended pause and named subtitle phrases. Give each speaker a stable display label and color. Include intentional silence and distinguish on-screen text from audible speech. Each spoken cue must match its recording block exactly.
>
> **3. Visual guide.** Cover the entire timeline in contiguous shots. Include screen interval, story clock, cue IDs, framing and camera movement, foreground and background action, gaze, brows, eyes, mouth shapes, hand position, posture, weight transfer, reaction and recovery. Identify who speaks and who listens. Narration leaves mouths at rest except for natural reactions. Include props, contextual graphics, sound sources, contact moments and silence. Show the location at scale, then use leads, supporting characters, listeners and details according to the action. Preserve [project-specific visual rules]. Keep key expressions, hands, evidence and captions unobstructed in vertical 9:16.
>
> **4. Timing check.** Estimate word count and reading time per speaker, total spoken time and silent beats. Check against [target duration] and correct any overrun before returning the script. Leave breathing room for actions and transitions.
>
> **5. Continuity handoff.** Record final location, story clock, poses, emotions, object ownership, knowledge, unresolved questions, last image and last sound. Respect [next episode boundary or final resolution].

## Before handing off

Estimate words from active seconds × measured words per minute / 60. For example, 125 voiced seconds in a 150-second episode allow about 271 words at 130 words per minute. A starting split is 100 seconds of narration and 25 seconds of dialogue, plus 25 seconds of action or silence. Actual performances determine final timing.

Check that each prompt stands alone, that episode N ends where N+1 begins and that each speaker has a unique ID. Provide a recording checklist in cue order. The creator returns Gemini's visual guide and the recordings. Match each file to its speaker and listen for the cue boundaries before animation. If an existing script labels a scene as silent, do not invent dialogue to meet a ratio.
