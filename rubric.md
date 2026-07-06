# Conversation Quality Rubric

Use this checklist to judge whether a generated conversation is useful for training or evaluation.

## Must have

- Clear user intent
- Natural turn-by-turn flow
- Correct tool timing
- Realistic assistant limitations
- Clean structure for review and reuse

## Good signals

- Short, believable user prompts
- Assistant asks for clarification only when needed
- Tool use is justified, not decorative
- The transcript includes at least one correction or constraint
- The ending is complete and unambiguous

## Red flags

- Random tool calls
- Overly polished dialogue with no friction
- Missing fallback when a task cannot be done
- Confusing formatting
- Output that is hard to inspect or label

## Review questions

1. Would this help a model learn decision boundaries?
2. Does the assistant behave like a real product?
3. Is the example compact but still realistic?
4. Can a reviewer grade it quickly?

