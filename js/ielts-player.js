/* The Foreign Express Academic IELTS sample player.
 * Objective sample questions can be scored locally. Writing and Speaking are
 * not assigned a band because no validated scoring service is connected.
 */
(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const testId = params.get('id') || '';
  const test = FE_TESTS[testId];
  const root = document.getElementById('teRoot');
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const keyForDraft = `tfe_ielts_draft_${testId}`;
  const readDraft = () => { try { return JSON.parse(localStorage.getItem(keyForDraft) || '{}') || {}; } catch (_) { return {}; } };
  const answers = readDraft();
  const saveDraft = () => { try { localStorage.setItem(keyForDraft, JSON.stringify(answers)); } catch (_) { toast('Draft could not be saved in this browser.'); } };

  if (!test || !root) {
    if (root) root.innerHTML = `<section class="lp-empty"><p class="lp-eyebrow">ACADEMIC PRACTICE</p><h1>Test not available</h1><p>This test ID is not connected to a local question set yet. Choose a playable practice set from the IELTS library.</p><a class="rv-btn rv-btn-dark" href="ielts.html#library">Return to Academic test library ↗</a></section>`;
    return;
  }

  if (typeof FE !== 'undefined' && FE.hasIeltsAccess && !FE.hasIeltsAccess(null, testId)) {
    root.innerHTML = FE.renderIeltsGateHtml(testId);
    return;
  }

  const sections = test.secs.map(id => FE_SECTIONS[id]).filter(Boolean);
  if (!sections.length) {
    root.innerHTML = `<section class="lp-empty"><h1>Test content missing</h1><p>The selected test has no connected sections. Check the test-data file before publishing it.</p><a href="ielts.html#library">Return to library</a></section>`;
    return;
  }

  let currentSection = 0;
  let sectionSeconds = sections[0].mins * 60;
  let sectionTimer = null;
  let highlighterOn = false;
  let audioPlaying = false;
  let audioStarted = false;
  let audioFinished = false;
  let currentUtterance = null;
  let activeListeningPart = 0;
  let activeListeningQuestion = 0;
  let activeReadingPart = 0;
  let activeReadingQuestion = 0;
  let pickedDragVal = null;
  let activeWriteTask = 'w1';
  let activeSpeakingPart = 0;
  let speakingClock = null;
  let speakingClockRemaining = 0;
  let speakingClockEnd = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let mediaChunks = [];
  let recording = false;
  let pendingSubmit = null;
  const recordings = {};
  const objectiveResults = [];
  const sectionResults = [];

  const totalQuestions = section => {
    if (section.type === 'writing') return (section.tasks || []).length || 1;
    if (section.type === 'speaking') return (section.parts || []).reduce((sum, part) => sum + (part.questions || []).length, 0);
    return (section.questions || []).length;
  };
  const optionsFor = question => question.t === 'tf' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : (question.opts || []);
  const totalQuestionsAll = sections.reduce((sum, section) => sum + totalQuestions(section), 0);
  const showToast = message => {
    if (window.FE && typeof FE.toast === 'function') FE.toast(message);
    else window.alert(message);
  };
  const formatTime = seconds => `${String(Math.floor(Math.max(0, seconds) / 60)).padStart(2, '0')}:${String(Math.max(0, seconds) % 60).padStart(2, '0')}`;
  const recordingExtension = record => String(record && record.type || '').toLowerCase().includes('mp4') ? 'm4a' : 'webm';
  const current = () => sections[currentSection];
  const currentPart = () => (current().parts || [])[activeSpeakingPart];

  function intro() {
    const readingOverride = sections.length === 1 && sections[0].type === 'reading' ? Math.max(60, Number(test.mins) || 60) : test.mins;
    root.innerHTML = `<section class="lp-intro">
      <p class="lp-eyebrow">THE FOREIGN EXPRESS · ACADEMIC IELTS</p>
      <h1>${esc(test.name)}<br><span>Full IELTS split-screen simulation.</span></h1>
      <p class="lp-intro-copy">Work in the left and right panes on desktop, move through all parts using the bottom navigator, and view your score and answer key immediately upon submission.</p>
      <div class="lp-mode-row"><span class="lp-mode-chip">EXAM TIMER</span><span class="lp-mode-chip">ACADEMIC ONLY</span><span class="lp-mode-chip">${sections.length} SECTION${sections.length === 1 ? '' : 'S'}</span><span class="lp-mode-chip">${readingOverride} MINUTES</span></div>
      <div class="lp-section-list">${sections.map((section, index) => {
        const mins = section.type === 'reading' ? Math.max(60, Number(section.mins) || 60) : section.mins;
        return `<div class="lp-section-preview"><b>${String(index + 1).padStart(2, '0')} · ${esc(section.title)}</b><small>${mins} min · ${totalQuestions(section)} ${section.type === 'speaking' ? 'prompts' : section.type === 'writing' ? 'tasks' : 'questions'}</small></div>`;
      }).join('')}</div>
      <div class="lp-disclaimer">This build contains original sample material, not licensed Cambridge test papers. Listening uses browser text-to-speech for the bundled sample script rather than an official audio recording. Writing and speaking are not automatically AI-scored.</div>
      <div class="lp-intro-actions"><button class="rv-btn rv-btn-dark" type="button" data-action="begin-test">Start test ↗</button><a class="rv-link-arrow" href="ielts.html#library">Back to test library →</a></div>
    </section>`;
  }

  function loadSection(index) {
    stopListening();
    clearInterval(sectionTimer);
    clearInterval(speakingClock);
    speakingClock = null;
    speakingClockEnd = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch (_) {}
    }
    stopTracks();
    currentSection = index;
    const sec = current();
    sectionSeconds = sec.type === 'reading' ? Math.max(60, Number(sec.mins) || 60) * 60 : (sec.mins || 30) * 60;
    audioPlaying = false;
    audioStarted = false;
    audioFinished = false;
    activeListeningPart = 0;
    activeListeningQuestion = 0;
    activeReadingPart = 0;
    activeReadingQuestion = 0;
    pickedDragVal = null;
    highlighterOn = false;
    activeWriteTask = 'w1';
    activeSpeakingPart = 0;
    const section = current();
    const singleColumnListening = section.type === 'listening';
    const isReading = section.type === 'reading';
    const panes = renderPanes(section);
    const splitMarkup = singleColumnListening
      ? `<div class="lp-listening-shell" id="listeningShell">${panes.left}${panes.right}</div>`
      : `<div class="lp-split-screen${isReading ? ' lp-reading-compact' : ''}"><section class="lp-pane lp-pane-left" id="srcPane">${panes.left}</section><section class="lp-pane lp-pane-right" id="qPane">${panes.right}</section></div>`;
    const showSectionTimer = section.type !== 'speaking';
    const audioBadge = singleColumnListening ? '<span class="lp-audio-pill" id="audioStatusPill">Audio ready</span>' : '';
    const submitLabel = (singleColumnListening || isReading) ? 'Finish' : (index === sections.length - 1 ? 'Finish section' : 'Submit & continue');
    const submitAction = singleColumnListening ? 'open-continue-screen' : 'submit-section';
    root.innerHTML = `<div class="lp-topbar">
        <div class="lp-topbar-title"><small>THE FOREIGN EXPRESS · ACADEMIC TEST PLAYER</small><strong>${esc(test.name)} · ${index + 1}/${sections.length} — ${esc(section.title)}</strong></div>
        <div class="lp-topbar-controls">${audioBadge}${showSectionTimer ? `<span class="lp-timer" id="teTimer">${formatTime(sectionSeconds)}</span>` : ''}
          <button class="lp-control-btn" type="button" data-action="${submitAction}">${submitLabel}</button>
          <a class="lp-control-btn lp-danger" href="ielts.html#library">Exit</a>
        </div>
      </div>
      ${splitMarkup}
      <nav class="${(singleColumnListening || isReading) ? 'lp-part-bar' : 'lp-question-nav'}" id="qNav" aria-label="Question navigation"></nav>`;

    if (isReading) {
      attachHighlight();
      renderListeningPartBar(section);
    } else if (singleColumnListening) {
      renderListeningPartBar(section);
    } else if (section.type === 'writing') {
      refreshWordCount();
      document.getElementById('qNav').innerHTML = '<span class="lp-nav-title">Writing workspace</span><span class="lp-muted">Switch between Task 1 and Task 2 using the tabs.</span>';
    } else if (section.type === 'speaking') {
      document.getElementById('qNav').style.display = 'none';
      refreshMicState();
    }
    if (showSectionTimer && !singleColumnListening) startSectionTimer();
  }

  function renderPanes(section) {
    if (section.type === 'reading') {
      return { left: renderReadingPassagePane(section), right: renderReadingBody(section) };
    }
    if (section.type === 'listening') {
      return { left: renderListeningAudioGate(), right: renderListeningBody(section) };
    }
    if (section.type === 'writing') return { left: renderWritingPrompt(section), right: renderWritingEditor(section) };
    if (section.type === 'speaking') return { left: renderSpeakingPrompt(section), right: renderSpeakingRecorder(section) };
    return { left: '<h2>Unsupported section</h2>', right: '<p>Section type is not configured.</p>' };
  }

  function renderQuestion(question, qIndex) {
    const key = `${currentSection}-${qIndex}`;
    const answer = answers[key];
    let body = '';
    if (question.t === 'fib') {
      body = `<input class="lp-answer-input" type="text" autocomplete="off" data-answer-key="${key}" value="${esc(answer || '')}" placeholder="Type your answer…" aria-label="Answer question ${qIndex + 1}">`;
    } else {
      const options = optionsFor(question);
      body = `<div class="lp-options">${options.map((option, optionIndex) => `<button type="button" class="lp-option ${answer === optionIndex ? 'is-selected' : ''}" data-action="pick-answer" data-key="${key}" data-choice="${optionIndex}" aria-pressed="${answer === optionIndex}"><span class="lp-option-key">${String.fromCharCode(65 + optionIndex)}</span><span>${esc(option)}</span></button>`).join('')}</div>`;
    }
    const questionLabel = question.t === 'tf' ? 'TRUE / FALSE / NOT GIVEN' : question.t === 'fib' ? 'Type your answer' : 'Choose one answer';
    return `<article class="lp-question-card" id="q-${key}"><span class="lp-question-title">${esc(question.q)}</span><p class="lp-question-note">${questionLabel}</p>${body}</article>`;
  }

  function renderWritingTabs(section) {
    const tasks = section.tasks || [{ id: 'w2', label: 'Task 2', title: section.title, prompt: section.prompt }];
    return `<div class="lp-task-tabs" role="tablist" aria-label="Writing task">${tasks.map(task => `<button type="button" class="lp-task-tab" role="tab" data-action="select-writing-task" data-task="${esc(task.id)}" aria-selected="${task.id === activeWriteTask}">${esc(task.label)}</button>`).join('')}</div>`;
  }

  function renderWritingPrompt(section) {
    const tasks = section.tasks || [{ id: 'w2', label: 'Task 2', title: section.title, prompt: section.prompt }];
    const task = tasks.find(item => item.id === activeWriteTask) || tasks[0];
    activeWriteTask = task.id;
    const table = task.table ? `<table class="lp-writing-data"><thead><tr>${task.table[0].map(cell => `<th>${esc(cell)}</th>`).join('')}</tr></thead><tbody>${task.table.slice(1).map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<p class="lp-pane-kicker">Academic Writing · Task prompt</p><h2>${esc(task.title || task.label)}</h2>${renderWritingTabs(section)}<p>${esc(task.prompt).replace(/\n/g, '<br>')}</p>${table}<div class="lp-disclaimer">The task above is original sample content created for this demo. Task 1 uses a sample data table, not a Cambridge paper.</div>`;
  }

  function renderWritingEditor(section) {
    const tasks = section.tasks || [{ id: 'w2', label: 'Task 2', title: section.title, prompt: section.prompt, minWords: 250 }];
    const task = tasks.find(item => item.id === activeWriteTask) || tasks[0];
    activeWriteTask = task.id;
    const minWords = task.id === 'w1' ? 150 : 250;
    const text = answers[task.id] || '';
    const words = countWords(text);
    return `<p class="lp-pane-kicker">Academic Writing · Your response</p><h2>Write your answer</h2>${renderWritingTabs(section)}
      <div class="lp-editor-toolbar"><strong>${esc(task.label)} response</strong><span id="wordCount" class="lp-word-count ${words < minWords ? 'is-short' : ''}">${words} words · minimum ${minWords}</span></div>
      <textarea id="essay" class="lp-writing-editor" data-writing-key="${esc(task.id)}" aria-label="${esc(task.label)} response" placeholder="Write your response here…">${esc(text)}</textarea>
      <p class="lp-local-save">Draft is autosaved in this browser only. It is not uploaded to a server.</p>
      <div class="lp-disclaimer">No AI Writing Checker API is connected in this build. Submission records word counts and completion status; it does not invent a band score.</div>`;
  }

  function renderSpeakingPrompt(section) {
    const part = currentPart();
    const cue = part.cue ? `<div class="lp-speak-cue"><small>PREPARATION CARD · ${esc(part.label.toUpperCase())}</small><p>${esc(part.cue)}</p></div>` : '';
    return `<p class="lp-pane-kicker">Academic Speaking · Examiner side</p><h2>${esc(part.title)}</h2>
      <div class="lp-part-tabs" role="tablist" aria-label="Speaking parts">${section.parts.map((item, index) => `<button type="button" class="lp-part-tab" role="tab" data-action="select-speaking-part" data-part="${index}" aria-selected="${index === activeSpeakingPart}">${esc(item.label)}</button>`).join('')}</div>
      ${cue}<p class="lp-muted">Use the prompts below to structure your answer. These are original practice prompts, not official test questions.</p>
      <ol class="lp-prompt-list">${part.questions.map(question => `<li>${esc(question)}</li>`).join('')}</ol>`;
  }

  function renderSpeakingRecorder(section) {
    const part = currentPart();
    const record = recordings[activeSpeakingPart];
    const reflectionKey = `speaking-reflection-${activeSpeakingPart}`;
    return `<p class="lp-pane-kicker">Academic Speaking · Response side</p><h2>Record your answer</h2>
      <div class="lp-recorder-card">
        <div class="lp-mic-status" id="micStatus"><span class="lp-mic-dot"></span><span id="micStatusText">Microphone not started</span></div>
        <p class="lp-muted">Browser microphone access is required. Recording stays in this page unless you choose to download it; it is not uploaded.</p>
        <div class="lp-speaking-clock" id="speakingClock">${record ? '00:00' : formatTime(part.prepSec || part.answerSec)}</div><div class="lp-speaking-clock-label" id="speakingClockLabel">${record ? 'Recording ready for playback/download' : (part.prepSec ? 'Preparation time available' : 'Answer time available') + ' · ' + (part.prepSec ? '1 minute prep' : `${Math.floor(part.answerSec / 60)} minute response window`)}</div>
        <div class="lp-recorder-actions">${part.prepSec ? '<button type="button" class="lp-record-btn secondary" data-action="start-speaking-prep">Start 1-minute prep</button>' : ''}<button type="button" class="lp-record-btn" data-action="start-speaking-recording" id="recordBtn">● Record answer</button><button type="button" class="lp-record-btn stop" data-action="stop-speaking-recording" id="stopRecordBtn" disabled>■ Stop</button></div>
        ${record ? `<audio class="lp-audio-preview" controls src="${record.url}"></audio><a class="lp-download-audio" href="${record.url}" download="foreign-express-speaking-part-${activeSpeakingPart + 1}.${recordingExtension(record)}">Download recorded answer ↗</a>` : '<p class="lp-muted" id="recordingHint">Your audio preview will appear here after you stop recording.</p>'}
      </div>
      <div class="lp-recorder-card"><label class="lp-question-title" for="reflection">Self-review notes</label><textarea id="reflection" class="lp-reflection" data-reflection-key="${reflectionKey}" placeholder="What felt clear? Which words or ideas would you improve?">${esc(answers[reflectionKey] || '')}</textarea><p class="lp-local-save">Notes are autosaved locally. Speaking band scoring and speech-to-text are not connected.</p></div>
      <div class="lp-disclaimer">Microphone capture generally requires HTTPS or localhost and your permission. If the browser does not support MediaRecorder, use another supported browser/device. No audio is sent to an AI service.</div>`;
  }

  function startSectionTimer() {
    clearInterval(sectionTimer);
    updateSectionClock();
    sectionTimer = setInterval(() => {
      sectionSeconds = Math.max(0, sectionSeconds - 1);
      updateSectionClock();
      if (sectionSeconds <= 0) {
        clearInterval(sectionTimer);
        showToast('Section time is up. Submitting your current work.');
        submitSection(true);
      }
    }, 1000);
  }

  function updateSectionClock() {
    const timer = document.getElementById('teTimer');
    if (!timer) return;
    timer.textContent = formatTime(sectionSeconds);
    timer.classList.toggle('low', sectionSeconds <= 60);
  }

  function countWords(text) {
    const trimmed = String(text || '').trim();
    return trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  }

  function refreshWordCount() {
    const field = document.getElementById('essay');
    const display = document.getElementById('wordCount');
    if (!field || !display) return;
    const taskId = field.dataset.writingKey;
    const minWords = taskId === 'w1' ? 150 : 250;
    const words = countWords(field.value);
    display.textContent = `${words} words · minimum ${minWords}`;
    display.classList.toggle('is-short', words < minWords);
  }

  function selectWritingTask(taskId) {
    if (!current().tasks || !current().tasks.some(task => task.id === taskId)) return;
    const field = document.getElementById('essay');
    if (field) { answers[field.dataset.writingKey] = field.value; saveDraft(); }
    activeWriteTask = taskId;
    document.getElementById('srcPane').innerHTML = renderWritingPrompt(current());
    document.getElementById('qPane').innerHTML = renderWritingEditor(current());
    refreshWordCount();
  }

  function renderQuestionNav(section) {
    const nav = document.getElementById('qNav');
    if (!nav) return;
    const answeredCount = section.questions.reduce((sum, _question, index) => {
      const value = answers[`${currentSection}-${index}`];
      return sum + (value !== undefined && String(value).trim() !== '' ? 1 : 0);
    }, 0);
    nav.innerHTML = `<span class="lp-nav-title">Questions</span>${section.questions.map((_q, index) => {
      const value = answers[`${currentSection}-${index}`];
      const answered = value !== undefined && String(value).trim() !== '';
      return `<button class="lp-qchip ${answered ? 'is-answered' : ''}" type="button" data-action="jump-question" data-question="${index}" aria-label="Jump to question ${index + 1}">${index + 1}</button>`;
    }).join('')}<span class="lp-muted" style="margin-left:auto">${answeredCount}/${section.questions.length} answered</span>`;
  }

  function pickAnswer(key, choice) {
    answers[key] = Number(choice);
    saveDraft();
    const section = current();
    const questionIndex = Number(key.split('-').pop());
    const question = section.questions[questionIndex];
    const card = document.getElementById(`q-${key}`);
    if (card && question) {
      card.querySelectorAll('[data-action="pick-answer"]').forEach(button => {
        const selected = Number(button.dataset.choice) === Number(choice);
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }
    if (section.type === 'reading' || section.type === 'listening') renderListeningPartBar(section);
    else renderQuestionNav(section);
  }

  function attachHighlight() {
    const passage = document.getElementById('passage');
    if (!passage) return;
    passage.addEventListener('mouseup', () => {
      if (!highlighterOn) return;
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.toString().trim().length < 2) return;
      try {
        const range = selection.getRangeAt(0);
        if (!passage.contains(range.commonAncestorContainer)) return;
        const mark = document.createElement('mark');
        mark.className = 'lp-highlighted';
        range.surroundContents(mark);
        selection.removeAllRanges();
      } catch (_) { showToast('Highlight a single text run at a time.'); }
    });
  }

  function clearHighlights() {
    document.querySelectorAll('#passage mark.lp-highlighted').forEach(mark => mark.replaceWith(document.createTextNode(mark.textContent)));
  }

  function listeningPartIndices(part, fallbackLen) {
    if (!part || !Array.isArray(part.blocks)) return Array.from({ length: fallbackLen }, (_, i) => i);
    const set = new Set();
    part.blocks.forEach(block => {
      if (block.type === 'notes-inline' && Array.isArray(block.lines)) {
        block.lines.forEach(line => {
          let m;
          const re = /\{\{(\d+)\}\}/g;
          while ((m = re.exec(line)) !== null) set.add(Number(m[1]));
        });
      } else if (block.type === 'table-inline' && Array.isArray(block.rows)) {
        block.rows.forEach(row => row.forEach(cell => {
          let m;
          const re = /\{\{(\d+)\}\}/g;
          while ((m = re.exec(cell)) !== null) set.add(Number(m[1]));
        }));
      } else if ((block.type === 'matching-dnd' || block.type === 'matching-headings-dnd') && Array.isArray(block.items)) {
        block.items.forEach(item => set.add(item.qIndex));
      } else if (block.type === 'map-dnd' && Array.isArray(block.slots)) {
        block.slots.forEach(slot => set.add(slot.qIndex));
      } else if (block.type === 'flowchart-dnd' && Array.isArray(block.steps)) {
        block.steps.forEach(step => set.add(step.qIndex));
      } else if ((block.type === 'radio-mcq' || block.type === 'tf-list' || block.type === 'mcq-two') && Array.isArray(block.qIndices)) {
        block.qIndices.forEach(qi => set.add(qi));
      }
    });
    if (!set.size) return Array.from({ length: fallbackLen }, (_, i) => i);
    return Array.from(set).sort((a, b) => a - b);
  }

  function listeningParts(section) {
    if (Array.isArray(section.parts) && section.parts.length) {
      return section.parts.map((part, idx) => ({
        label: part.label || `Part ${idx + 1}`,
        title: part.title || `Part ${idx + 1}`,
        passage: part.passage || section.passage || '',
        blocks: part.blocks || [],
        qIndices: listeningPartIndices(part, section.questions.length)
      }));
    }
    return [{
      label: 'Part 1',
      title: section.title || 'Section',
      passage: section.passage || '',
      blocks: [{ type: 'legacy-list' }],
      qIndices: section.questions.map((_, i) => i)
    }];
  }

  function renderListeningAudioGate() {
    if (audioStarted) return '';
    return `<div class="lp-audio-gate" id="audioGate" role="dialog" aria-modal="true" aria-labelledby="audioGateTitle">
      <div class="lp-audio-gate-card">
        <h2 id="audioGateTitle">Listening Audio</h2>
        <p>You will be listening to an audio clip during this test. You will not be permitted to pause or rewind the audio while answering the questions. To continue, click Play.</p>
        <button type="button" class="lp-play-gate-btn" data-action="play-audio">▶ Play</button>
      </div>
    </div>`;
  }

  function renderInlinePlaceholders(text) {
    return esc(text).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const qIndex = Number(idxStr);
      const key = `${currentSection}-${qIndex}`;
      const val = answers[key] || '';
      return `<input type="text" class="lp-inline-input" id="q-${currentSection}-${qIndex}" data-answer-key="${key}" value="${esc(val)}" aria-label="Question ${qIndex + 1}" placeholder="${qIndex + 1}" autocomplete="off" spellcheck="false">`;
    });
  }

  function renderDropzone(qIndex, placeholder) {
    const key = `${currentSection}-${qIndex}`;
    const val = answers[key] || '';
    const inner = val
      ? `<span>${esc(val)}</span><button type="button" class="lp-drop-clear" data-action="clear-drop" data-key="${key}" aria-label="Clear answer">×</button>`
      : `<span class="lp-drop-placeholder">${esc(placeholder || String(qIndex + 1))}</span>`;
    return `<div class="lp-dropzone ${val ? 'is-filled' : ''}" id="q-${currentSection}-${qIndex}" data-drop-key="${key}" data-action="drop-click" tabindex="0">${inner}</div>`;
  }

  function renderDndPool(block, usedValues) {
    const chips = (block.options || []).map(opt => {
      const val = opt.k;
      const isUsed = usedValues.has(val);
      const isPicked = pickedDragVal === val;
      const label = opt.text && opt.text !== opt.k ? `${opt.k} — ${opt.text}` : opt.text || opt.k;
      return `<button type="button" class="lp-drag-chip ${isUsed ? 'is-used' : ''} ${isPicked ? 'is-picked' : ''}" draggable="true" data-drag-val="${esc(val)}" data-action="pick-drag-chip">${esc(label)}</button>`;
    }).join('');
    return `<div class="lp-dnd-pool"><h4>${esc(block.poolTitle || 'Options')}</h4><div class="lp-dnd-chips">${chips}</div></div>`;
  }

  function renderListeningBlock(section, block) {
    const inst = block.instruction ? `<p class="lp-block-inst">${esc(block.instruction)}</p>` : '';
    if (block.type === 'notes-inline') {
      const heading = block.heading ? `<h3>${esc(block.heading)}</h3>` : '';
      const lines = (block.lines || []).map(line => `<div class="lp-notes-line">${renderInlinePlaceholders(line)}</div>`).join('');
      return `<section class="lp-block-card">${inst}<div class="lp-notes-box">${heading}${lines}</div></section>`;
    }
    if (block.type === 'table-inline') {
      const head = `<tr>${(block.headers || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr>`;
      const body = (block.rows || []).map(row => `<tr>${row.map(cell => `<td>${renderInlinePlaceholders(cell)}</td>`).join('')}</tr>`).join('');
      return `<section class="lp-block-card">${inst}<table class="lp-table"><thead>${head}</thead><tbody>${body}</tbody></table></section>`;
    }
    if (block.type === 'matching-dnd' || block.type === 'matching-headings-dnd') {
      const items = block.items || [];
      const used = new Set(items.map(it => answers[`${currentSection}-${it.qIndex}`]).filter(Boolean));
      const rows = items.map(it => `<div class="lp-dnd-row"><span class="lp-dnd-label">${esc(it.label)}</span>${renderDropzone(it.qIndex, 'Drop')}</div>`).join('');
      return `<section class="lp-block-card">${inst}<div class="lp-dnd-grid"><div class="lp-dnd-targets">${rows}</div>${renderDndPool(block, used)}</div></section>`;
    }
    if (block.type === 'tf-list') {
      const cards = (block.qIndices || []).map(qi => section.questions[qi] ? renderQuestion(section.questions[qi], qi) : '').join('');
      return `<section class="lp-block-card">${inst}${cards}</section>`;
    }
    if (block.type === 'mcq-two') {
      const qIndices = block.qIndices || [];
      const keysAttr = qIndices.map(qi => `${currentSection}-${qi}`).join(',');
      const selected = qIndices.map(qi => answers[`${currentSection}-${qi}`]).filter(Boolean);
      const optsHtml = (block.options || []).map(opt => {
        const isSel = selected.includes(opt.k);
        return `<label class="lp-mcq-two-opt ${isSel ? 'is-selected' : ''}"><input type="checkbox" value="${esc(opt.k)}" data-mcq-two-keys="${keysAttr}" ${isSel ? 'checked' : ''}><span><strong>${esc(opt.k)}.</strong> ${esc(opt.text)}</span></label>`;
      }).join('');
      return `<section class="lp-block-card" id="q-${currentSection}-${qIndices[0]}">${inst}<div class="lp-mcq-two-card"><p class="lp-question-note">Selected ${selected.length} of 2</p><div class="lp-mcq-two-list">${optsHtml}</div></div></section>`;
    }
    if (block.type === 'map-dnd') {
      const slots = block.slots || [];
      const used = new Set(slots.map(s => answers[`${currentSection}-${s.qIndex}`]).filter(Boolean));
      const slotCell = s => `<div class="lp-map-cell"><strong>Q${s.num} · ${esc(s.area)}</strong>${renderDropzone(s.qIndex, `Q${s.num}`)}</div>`;
      let boardHtml = '';
      if (slots.length === 5) {
        boardHtml = `<div class="lp-map-board">
          <div class="lp-map-cell is-static"><strong>North Lawn</strong><span>Outdoor Garden</span></div>
          ${slotCell(slots[0])}
          ${slotCell(slots[1])}
          ${slotCell(slots[4])}
          <div class="lp-map-cell is-static"><strong>Central Atrium</strong><span>Main Lobby</span></div>
          ${slotCell(slots[2])}
          <div class="lp-map-cell is-static"><strong>West Wing</strong><span>Book Return Corridor</span></div>
          <div class="lp-map-cell is-static"><strong>Main Entrance</strong><span>South Gate</span></div>
          ${slotCell(slots[3])}
        </div>`;
      } else {
        boardHtml = `<div class="lp-map-board">${slots.map(slotCell).join('')}</div>`;
      }
      return `<section class="lp-block-card">${inst}<div class="lp-dnd-grid">${boardHtml}${renderDndPool(block, used)}</div></section>`;
    }
    if (block.type === 'flowchart-dnd') {
      const steps = block.steps || [];
      const used = new Set(steps.map(s => answers[`${currentSection}-${s.qIndex}`]).filter(Boolean));
      const flowHtml = `<div class="lp-flowchart">${steps.map((s, idx) => `
        <div class="lp-flow-step">
          <span><strong>Q${s.num}.</strong> ${esc(s.prefix || '')}</span>
          ${renderDropzone(s.qIndex, `Q${s.num}`)}
          <span>${esc(s.suffix || '')}</span>
        </div>
        ${idx < steps.length - 1 ? '<div class="lp-flow-arrow" aria-hidden="true">↓</div>' : ''}
      `).join('')}</div>`;
      return `<section class="lp-block-card">${inst}<div class="lp-dnd-grid">${flowHtml}${renderDndPool(block, used)}</div></section>`;
    }
    if (block.type === 'radio-mcq') {
      const cards = (block.qIndices || []).map(qi => {
        const q = section.questions[qi];
        if (!q) return '';
        const key = `${currentSection}-${qi}`;
        const cur = answers[key];
        const opts = (q.opts || q.options || []).map((opt, optIdx) => {
          const checked = cur !== undefined && cur !== '' && String(cur) === String(optIdx);
          return `<label class="lp-radio-opt ${checked ? 'is-selected' : ''}"><input type="radio" name="mcq-${key}" value="${optIdx}" data-radio-key="${key}" ${checked ? 'checked' : ''}><span>${esc(opt)}</span></label>`;
        }).join('');
        return `<div class="lp-radio-card" id="q-${currentSection}-${qi}"><p class="lp-radio-q">${esc(q.q || q.prompt || '')}</p><div class="lp-radio-list">${opts}</div></div>`;
      }).join('');
      return `<section class="lp-block-card">${inst}${cards}</section>`;
    }
    if (block.type === 'legacy-list') {
      return section.questions.map((question, qIndex) => renderQuestion(question, qIndex)).join('');
    }
    return '';
  }

  function renderReadingPassagePane(section) {
    const parts = listeningParts(section);
    if (activeReadingPart >= parts.length) activeReadingPart = 0;
    const part = parts[activeReadingPart];
    const passageHtml = String(part.passage || section.passage || '').replace(/\{\{slot:(\d+)\}\}/g, (_, idxStr) => {
      const qi = Number(idxStr);
      return `<span class="lp-passage-slot">${renderDropzone(qi, `Q${qi + 1}`)}</span>`;
    });
    return `<p class="lp-pane-kicker">Academic Reading · ${esc(part.label)}</p><h2>${esc(part.title)}</h2>
      <div class="lp-tool-row"><button type="button" class="lp-tool" data-action="toggle-highlighter" id="hlBtn" aria-pressed="${highlighterOn}">Highlight: ${highlighterOn ? 'on' : 'off'}</button><button type="button" class="lp-tool" data-action="clear-highlights">Clear highlights</button></div>
      <div class="lp-passage" id="passage">${passageHtml}</div>`;
  }

  function renderReadingBody(section) {
    const parts = listeningParts(section);
    if (activeReadingPart >= parts.length) activeReadingPart = 0;
    const part = parts[activeReadingPart];
    const blocksHtml = (part.blocks || []).map(block => renderListeningBlock(section, block)).join('');
    return `<p class="lp-pane-kicker">Questions · ${esc(part.label)}</p><h2>${esc(part.label)} Questions</h2>${blocksHtml}`;
  }

  function renderListeningBody(section) {
    const parts = listeningParts(section);
    if (activeListeningPart >= parts.length) activeListeningPart = 0;
    const part = parts[activeListeningPart];
    const blocksHtml = (part.blocks || []).map(block => renderListeningBlock(section, block)).join('');
    return `<div class="lp-listening-body" id="listeningBody"><div class="lp-part-header"><h2>${esc(part.title)}</h2></div>${blocksHtml}</div>`;
  }

  function renderListeningPartBar(section) {
    const nav = document.getElementById('qNav');
    if (!nav || (section.type !== 'listening' && section.type !== 'reading')) return;
    const isReading = section.type === 'reading';
    const activePart = isReading ? activeReadingPart : activeListeningPart;
    const activeQ = isReading ? activeReadingQuestion : activeListeningQuestion;
    const parts = listeningParts(section);
    const groupsHtml = parts.map((part, pIdx) => {
      const qList = part.qIndices || [];
      const isFilled = qi => {
        const v = answers[`${currentSection}-${qi}`];
        return v !== undefined && v !== null && String(v).trim() !== '';
      };
      const done = qList.filter(isFilled).length;
      if (pIdx === activePart) {
        const chips = qList.map(qi => {
          const isAns = isFilled(qi);
          const isCur = qi === activeQ;
          return `<button type="button" class="lp-qnum ${isAns ? 'is-answered' : ''} ${isCur ? 'is-current' : ''}" data-action="jump-listening-q" data-part="${pIdx}" data-question="${qi}">${qi + 1}</button>`;
        }).join('');
        return `<div class="lp-part-active-group"><span class="lp-part-active-label">${esc(part.label)}</span>${chips}</div>`;
      }
      return `<button type="button" class="lp-part-pill" data-action="select-listening-part" data-part="${pIdx}"><strong>${esc(part.label)}</strong><span>${done} of ${qList.length}</span></button>`;
    }).join('');
    const arrowsHtml = `<div class="lp-bar-arrows">
      <button type="button" class="lp-arrow-btn" data-action="prev-listening-q" aria-label="Previous question">←</button>
      <button type="button" class="lp-arrow-btn" data-action="next-listening-q" aria-label="Next question">→</button>
      <button type="button" class="lp-arrow-btn is-submit" data-action="${isReading ? 'submit-section' : 'open-continue-screen'}" aria-label="Finish section">✓</button>
    </div>`;
    nav.innerHTML = `<div class="lp-part-groups">${groupsHtml}</div>${arrowsHtml}`;
  }

  function showContinueScreen() {
    const shell = document.getElementById('listeningShell');
    if (!shell) { submitSection(false); return; }
    shell.innerHTML = `<div class="lp-continue-card">
      <h2>Click next to continue</h2>
      <p>You have reached the end of the Listening section. Click <strong>Next</strong> to submit your answers and view your score and answer key.</p>
      <div class="lp-continue-actions">
        <button type="button" class="lp-btn lp-btn-ghost" data-action="cancel-continue">Back to questions</button>
        <button type="button" class="lp-btn lp-btn-primary" data-action="confirm-continue">Next →</button>
      </div>
    </div>`;
  }

  function refreshListeningView() {
    const section = current();
    if (section.type === 'listening') {
      const shell = document.getElementById('listeningShell');
      if (!shell) return;
      shell.innerHTML = `${renderListeningAudioGate()}${renderListeningBody(section)}`;
      renderListeningPartBar(section);
    } else if (section.type === 'reading') {
      const srcPane = document.getElementById('srcPane');
      const qPane = document.getElementById('qPane');
      if (srcPane) srcPane.innerHTML = renderReadingPassagePane(section);
      if (qPane) qPane.innerHTML = renderReadingBody(section);
      attachHighlight();
      renderListeningPartBar(section);
    }
  }

  function jumpToListeningQuestion(partIdx, qIndex) {
    const section = current();
    const isReading = section.type === 'reading';
    const parts = listeningParts(section);
    const prevPart = isReading ? activeReadingPart : activeListeningPart;
    const partChanged = partIdx !== prevPart;
    const clampedPart = Math.max(0, Math.min(partIdx, parts.length - 1));
    if (isReading) {
      activeReadingPart = clampedPart;
      activeReadingQuestion = qIndex;
    } else {
      activeListeningPart = clampedPart;
      activeListeningQuestion = qIndex;
    }
    if (partChanged) {
      refreshListeningView();
    } else {
      renderListeningPartBar(section);
    }
    const target = document.getElementById(`q-${currentSection}-${qIndex}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (target.tagName === 'INPUT') target.focus();
    }
  }

  function stepListeningQuestion(delta) {
    const section = current();
    const isReading = section.type === 'reading';
    const total = section.questions.length;
    const curQ = isReading ? activeReadingQuestion : activeListeningQuestion;
    const nextQ = Math.max(0, Math.min(total - 1, curQ + delta));
    const parts = listeningParts(section);
    let targetPart = isReading ? activeReadingPart : activeListeningPart;
    parts.forEach((p, idx) => {
      if (p.qIndices.includes(nextQ)) targetPart = idx;
    });
    jumpToListeningQuestion(targetPart, nextQ);
  }

  function splitSpeechSegments(chunks) {
    const out = [];
    (chunks || []).forEach(chunk => {
      const text = String(chunk || '').trim();
      if (!text) return;
      const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
      sentences.forEach(s => {
        const clean = s.trim();
        if (!clean) return;
        if (clean.length <= 180) {
          out.push(clean);
        } else {
          clean.split(/,\s+|;\s+/).forEach(part => {
            const p = part.trim();
            if (p) out.push(p);
          });
        }
      });
    });
    return out;
  }

  function playListening() {
    const section = current();
    audioStarted = true;
    const gate = document.getElementById('audioGate');
    if (gate) gate.remove();
    startSectionTimer();
    const pill = document.getElementById('audioStatusPill');
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      if (pill) { pill.textContent = 'Audio unavailable (timer running)'; }
      showToast('This browser does not support read-aloud. Timer started.');
      return;
    }
    if (audioPlaying) return;
    const segments = splitSpeechSegments(section.chunks);
    if (!segments.length) {
      audioFinished = true;
      if (pill) { pill.textContent = 'Audio finished'; pill.classList.remove('is-playing'); }
      return;
    }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    } catch (_) {}
    let segIndex = 0;
    audioPlaying = true;
    if (pill) { pill.textContent = 'Audio playing'; pill.classList.add('is-playing'); }
    const step = () => {
      if (!audioPlaying || segIndex >= segments.length) {
        audioPlaying = false;
        audioFinished = true;
        currentUtterance = null;
        if (pill) { pill.textContent = 'Audio finished'; pill.classList.remove('is-playing'); }
        return;
      }
      const utterance = new SpeechSynthesisUtterance(segments[segIndex]);
      utterance.lang = 'en-US';
      utterance.rate = 0.92;
      currentUtterance = utterance;
      utterance.onend = () => {
        if (!audioPlaying) return;
        segIndex += 1;
        step();
      };
      utterance.onerror = () => {
        audioPlaying = false;
        currentUtterance = null;
        if (pill) { pill.textContent = 'Audio stopped'; pill.classList.remove('is-playing'); }
      };
      window.speechSynthesis.speak(utterance);
    };
    step();
  }

  function stopListening() {
    audioPlaying = false;
    currentUtterance = null;
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }


  function renderSpeakingPart() {
    clearInterval(speakingClock);
    speakingClock = null;
    speakingClockEnd = null;
    stopListening();
    document.getElementById('srcPane').innerHTML = renderSpeakingPrompt(current());
    document.getElementById('qPane').innerHTML = renderSpeakingRecorder(current());
    refreshMicState();
  }

  function startSpeakingPrep() {
    const part = currentPart();
    if (!part || !part.prepSec) { showToast('This part does not have a separate preparation timer.'); return; }
    if (recording || speakingClock) { showToast('A preparation or recording timer is already running.'); return; }
    speakingClockRemaining = part.prepSec;
    const prepButton = root.querySelector('[data-action="start-speaking-prep"]');
    if (prepButton) prepButton.disabled = true;
    updateSpeakingClock('Preparation time');
    const recordButton = document.getElementById('recordBtn');
    if (recordButton) recordButton.disabled = true;
    speakingClock = setInterval(() => {
      speakingClockRemaining = Math.max(0, speakingClockRemaining - 1);
      updateSpeakingClock('Preparation time');
      if (speakingClockRemaining <= 0) {
        clearInterval(speakingClock); speakingClock = null;
        const label = document.getElementById('speakingClockLabel');
        if (label) label.textContent = 'Prep complete · click Record answer when ready';
        refreshMicState();
        showToast('Preparation finished. Start recording when ready.');
      }
    }, 1000);
  }

  function updateSpeakingClock(labelText) {
    const clock = document.getElementById('speakingClock');
    const label = document.getElementById('speakingClockLabel');
    if (clock) clock.textContent = formatTime(speakingClockRemaining);
    if (label) label.textContent = labelText;
  }

  async function startSpeakingRecording() {
    if (recording) { showToast('A recording is already running.'); return; }
    if (speakingClock !== null) { showToast('Finish the preparation timer before recording.'); return; }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function' || typeof window.MediaRecorder === 'undefined') {
      showToast('Microphone recording needs a supported browser on HTTPS or localhost.');
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const mimeType = mimeCandidates.find(type => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(type));
      mediaRecorder = mimeType ? new MediaRecorder(mediaStream, { mimeType }) : new MediaRecorder(mediaStream);
      mediaChunks = [];
      mediaRecorder.ondataavailable = event => { if (event.data && event.data.size) mediaChunks.push(event.data); };
      mediaRecorder.onerror = () => { showToast('Recording failed. Check your browser microphone settings.'); refreshMicState(); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(mediaChunks, { type: mediaRecorder && mediaRecorder.mimeType || 'audio/webm' });
        stopTracks();
        recording = false;
        if (blob.size) {
          const previous = recordings[activeSpeakingPart];
          if (previous && previous.url) URL.revokeObjectURL(previous.url);
          const url = URL.createObjectURL(blob);
          recordings[activeSpeakingPart] = { blob, url, type: blob.type, size: blob.size };
          const qPane = document.getElementById('qPane');
          if (qPane) qPane.innerHTML = renderSpeakingRecorder(current());
          showToast('Recording ready. Play it back or download it before finishing.');
        } else {
          refreshMicState();
          showToast('No audio data was captured. Please check microphone permission.');
        }
        if (pendingSubmit !== null) {
          const auto = pendingSubmit;
          pendingSubmit = null;
          setTimeout(() => submitSection(auto), 0);
        }
      };
      mediaRecorder.start(1000);
      recording = true;
      refreshMicState();
      const part = currentPart();
      clearInterval(speakingClock);
      speakingClockRemaining = part.answerSec || 120;
      updateSpeakingClock('Recording · time remaining');
      speakingClock = setInterval(() => {
        speakingClockRemaining = Math.max(0, speakingClockRemaining - 1);
        updateSpeakingClock('Recording · time remaining');
        if (speakingClockRemaining <= 0) stopSpeakingRecording();
      }, 1000);
    } catch (error) {
      stopTracks();
      refreshMicState();
      const message = error && error.name === 'NotAllowedError' ? 'Microphone permission was denied. Allow the microphone in browser settings.' : 'Could not start the microphone. Use HTTPS or localhost and check device access.';
      showToast(message);
    }
  }

  function stopSpeakingRecording() {
    clearInterval(speakingClock);
    speakingClock = null;
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch (_) { recording = false; stopTracks(); refreshMicState(); }
    } else {
      recording = false;
      stopTracks();
      refreshMicState();
    }
  }

  function stopTracks() {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => { try { track.stop(); } catch (_) {} });
      mediaStream = null;
    }
  }

  function refreshMicState() {
    const status = document.getElementById('micStatus');
    const text = document.getElementById('micStatusText');
    const recordButton = document.getElementById('recordBtn');
    const stopButton = document.getElementById('stopRecordBtn');
    if (status) status.classList.toggle('is-recording', recording);
    if (text) text.textContent = recording ? 'Recording · microphone active' : (recordings[activeSpeakingPart] ? 'Recording captured in this page' : 'Microphone not started');
    if (recordButton) recordButton.disabled = recording || speakingClock !== null;
    if (stopButton) stopButton.disabled = !recording;
  }

  function submitSection(auto) {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      pendingSubmit = auto;
      stopSpeakingRecording();
      return;
    }
    clearInterval(sectionTimer);
    clearInterval(speakingClock);
    stopListening();
    const section = current();
    let score = null;
    let band = null;
    let total = 0;
    const detail = [];

    if (section.type === 'reading' || section.type === 'listening') {
      let correct = 0;
      total = section.questions.length;
      section.questions.forEach((question, index) => {
        const answer = answers[`${currentSection}-${index}`];
        let isCorrect = false;
        if (question.t === 'fib') {
          const normalize = value => String(value || '').toLowerCase().replace(/[.,!?]/g, '').trim();
          isCorrect = (question.accept || []).some(value => normalize(value) === normalize(answer));
        } else {
          isCorrect = Number(answer) === Number(question.a);
        }
        if (isCorrect) correct += 1;
        const options = optionsFor(question);
        detail.push({
          q: question.q,
          user: question.t === 'fib' ? (answer || '— skipped —') : (answer !== undefined ? options[Number(answer)] : '— skipped —'),
          correct: question.t === 'fib' ? ((question.accept || [])[0] || '') : (options[Number(question.a)] || ''),
          ok: isCorrect,
          why: question.why || ''
        });
      });
      score = correct;
      band = FE.bandFromRaw(correct, Math.max(1, total));
      objectiveResults.push({ skill: section.type, band });
    } else if (section.type === 'writing') {
      const tasks = section.tasks || [{ id: 'w2', label: 'Task 2', prompt: section.prompt }];
      tasks.forEach(task => {
        const words = countWords(answers[task.id] || '');
        const minimum = task.id === 'w1' ? 150 : 250;
        detail.push({ task: task.label || task.id, words, minimum, meetsMinimum: words >= minimum });
      });
    } else if (section.type === 'speaking') {
      const captured = Object.keys(recordings).filter(key => recordings[key] && recordings[key].size > 0).length;
      detail.push({ task: 'Recorded parts', value: `${captured} of ${(section.parts || []).length}` });
      (section.parts || []).forEach((part, index) => {
        const reflection = answers[`speaking-reflection-${index}`];
        if (reflection && reflection.trim()) detail.push({ task: `${part.label} self-review`, value: reflection.trim() });
      });
    }

    sectionResults.push({ name: section.title, type: section.type, score, total, band, detail });
    if (window.FE && typeof FE.setProgress === 'function') FE.setProgress(testId, Math.round(((currentSection + 1) / sections.length) * 100));
    if (currentSection + 1 < sections.length) {
      showToast(auto ? 'Time finished. Moving to the next section.' : 'Section submitted. Opening the next section.');
      setTimeout(() => loadSection(currentSection + 1), 450);
    } else {
      finishTest();
    }
  }

  function finishTest() {
    clearInterval(sectionTimer);
    clearInterval(speakingClock);
    stopListening();
    if (window.FE && typeof FE.setProgress === 'function') FE.setProgress(testId, 100);
    const scored = sectionResults.filter(result => Number.isFinite(result.band));
    const practiceAverage = scored.length ? Math.round(scored.reduce((sum, result) => sum + result.band, 0) / scored.length * 2) / 2 : null;
    if (scored.length && window.FE && typeof FE.addResult === 'function') {
      FE.addResult({ test: testId, name: test.name, band: practiceAverage, detail: scored.map(result => `${result.type}: ${result.band}`).join(' · ') + ' · Objective sample estimate only' });
    }
    const summaries = sectionResults.map(result => {
      if (result.type === 'reading' || result.type === 'listening') {
        const rows = (result.detail || []).map((item, idx) => `<tr class="${item.ok ? 'lp-review-ok' : 'lp-review-bad'}">
          <td>Q${idx + 1}</td>
          <td>${esc(item.q || '')}</td>
          <td>${esc(item.user || '—')}</td>
          <td><strong>${esc(item.correct)}</strong></td>
          <td>${item.ok ? '✓' : '✗'}</td>
          <td>${esc(item.why || '')}</td>
        </tr>`).join('');
        return `<div class="lp-result-card"><h3>${esc(result.name)}</h3><div class="lp-result-row"><span>Correct answers</span><b>${result.score}/${result.total}</b></div><div class="lp-result-row"><span>Practice band estimate</span><span class="lp-result-badge">Band ${result.band}</span></div>
          <table class="lp-review-table"><thead><tr><th>#</th><th>Question</th><th>Your Answer</th><th>Correct Answer</th><th>Result</th><th>Explanation</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      if (result.type === 'writing') {
        return `<div class="lp-result-card"><h3>${esc(result.name)}</h3>${result.detail.map(item => `<div class="lp-result-row"><span>${esc(item.task)} word count</span><b>${item.words} / ${item.minimum} minimum ${item.meetsMinimum ? '✓' : '· below target'}</b></div>`).join('')}<p>No writing band is generated because a validated AI scoring service is not connected. Review the task response, structure, grammar and vocabulary yourself or connect a rubric-based writing service.</p></div>`;
      }
      const partRecords = result.detail.find(item => item.task === 'Recorded parts');
      const partAudio = Object.entries(recordings).map(([partIndex, record]) => `<div class="lp-result-card"><h3>Speaking Part ${Number(partIndex) + 1} recording</h3><audio class="lp-audio-preview" controls src="${record.url}"></audio><a class="lp-download-audio" href="${record.url}" download="foreign-express-speaking-part-${Number(partIndex) + 1}.${recordingExtension(record)}">Download audio ↗</a></div>`).join('');
      const reflections = result.detail.filter(item => item.task !== 'Recorded parts').map(item => `<div class="lp-result-row"><span>${esc(item.task)}</span><b>${esc(item.value)}</b></div>`).join('');
      return `<div class="lp-result-card"><h3>${esc(result.name)}</h3><div class="lp-result-row"><span>Recordings captured</span><b>${esc(partRecords ? partRecords.value : '0')}</b></div>${reflections}<p>No speaking band or transcript is produced: there is no speech-to-text or AI evaluator connected in this static build.</p></div>${partAudio}`;
    }).join('');
    const scoreBlock = practiceAverage === null ? '<div class="lp-result-note"><b>No automatic band score generated.</b> Writing and Speaking require a real scoring service; this build does not manufacture an AI score.</div>' : `<div class="lp-result-note"><b>Objective sample practice estimate: Band ${practiceAverage}.</b> This averages the bundled Reading/Listening demo samples only. It is not an official score or a reliable full-test predictor.</div>`;
    root.innerHTML = `<section class="lp-complete"><p class="lp-eyebrow">SESSION COMPLETE · ACADEMIC IELTS</p><h1>Your test results<br><span>&amp; answer review.</span></h1><p class="lp-intro-copy">Review your score, correct answers, task word counts and any speaking recordings below.</p>${scoreBlock}${summaries}<div class="lp-intro-actions"><a href="ielts.html#library" class="rv-btn rv-btn-dark">Return to Academic test library ↗</a><a href="tests.html" class="rv-link-arrow">View test sets →</a><button type="button" class="lp-control-btn" data-action="clear-draft">Clear local text draft</button></div><div class="lp-disclaimer">Answers and drafts are stored locally in your browser. Guest results are not a secure account record. Speaking recordings are kept in this page's memory and can be downloaded above; they are not uploaded or persisted after the page is closed.</div></section>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'begin-test') loadSection(0);
    else if (action === 'submit-section') {
      if (window.confirm('Submit this section? You will move to the next section or the review screen.')) submitSection(false);
    } else if (action === 'open-continue-screen') showContinueScreen();
    else if (action === 'cancel-continue') refreshListeningView();
    else if (action === 'confirm-continue') submitSection(false);
    else if (action === 'select-listening-part') {
      const pIdx = Number(button.dataset.part);
      const parts = listeningParts(current());
      const firstQ = parts[pIdx] && parts[pIdx].qIndices.length ? parts[pIdx].qIndices[0] : 0;
      jumpToListeningQuestion(pIdx, firstQ);
    } else if (action === 'jump-listening-q') {
      jumpToListeningQuestion(Number(button.dataset.part), Number(button.dataset.question));
    } else if (action === 'prev-listening-q') stepListeningQuestion(-1);
    else if (action === 'next-listening-q') stepListeningQuestion(1);
    else if (action === 'pick-drag-chip') {
      const val = button.dataset.dragVal;
      pickedDragVal = pickedDragVal === val ? null : val;
      refreshListeningView();
    } else if (action === 'clear-drop') {
      event.stopPropagation();
      answers[button.dataset.key] = '';
      saveDraft();
      refreshListeningView();
    } else if (action === 'drop-click') {
      if (!pickedDragVal) return;
      answers[button.dataset.dropKey] = pickedDragVal;
      pickedDragVal = null;
      saveDraft();
      refreshListeningView();
    } else if (action === 'pick-answer') pickAnswer(button.dataset.key, button.dataset.choice);
    else if (action === 'jump-question') {
      const target = document.getElementById(`q-${currentSection}-${button.dataset.question}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (action === 'toggle-highlighter') {
      highlighterOn = !highlighterOn;
      button.textContent = `Highlight: ${highlighterOn ? 'on' : 'off'}`;
      button.classList.toggle('is-active', highlighterOn);
      button.setAttribute('aria-pressed', String(highlighterOn));
    } else if (action === 'clear-highlights') clearHighlights();
    else if (action === 'play-audio') playListening();
    else if (action === 'select-writing-task') selectWritingTask(button.dataset.task);
    else if (action === 'select-speaking-part') {
      if (recording || speakingClock) { showToast('Stop the recording or timer before switching parts.'); return; }
      const index = Number(button.dataset.part);
      if (!Number.isInteger(index) || index < 0 || index >= current().parts.length) return;
      activeSpeakingPart = index;
      renderSpeakingPart();
    } else if (action === 'start-speaking-prep') startSpeakingPrep();
    else if (action === 'start-speaking-recording') startSpeakingRecording();
    else if (action === 'stop-speaking-recording') stopSpeakingRecording();
    else if (action === 'clear-draft') {
      if (window.confirm('Clear locally saved written answers and self-review notes for this test?')) {
        Object.keys(answers).forEach(key => delete answers[key]);
        try { localStorage.removeItem(keyForDraft); } catch (_) {}
        showToast('Local text draft cleared. Refresh the test page to restart.');
      }
    }
  });

  root.addEventListener('input', event => {
    const field = event.target;
    if (field.matches('[data-answer-key]')) {
      answers[field.dataset.answerKey] = field.value;
      saveDraft();
      const sec = current();
      if (sec.type === 'listening' || sec.type === 'reading') renderListeningPartBar(sec);
      else renderQuestionNav(sec);
    } else if (field.matches('[data-writing-key]')) {
      answers[field.dataset.writingKey] = field.value;
      saveDraft();
      refreshWordCount();
    } else if (field.matches('[data-reflection-key]')) {
      answers[field.dataset.reflectionKey] = field.value;
      saveDraft();
    }
  });

  root.addEventListener('change', event => {
    const field = event.target;
    if (field.matches('[data-radio-key]')) {
      const key = field.dataset.radioKey;
      answers[key] = field.value;
      saveDraft();
      const card = field.closest('.lp-radio-list');
      if (card) card.querySelectorAll('.lp-radio-opt').forEach(lbl => lbl.classList.toggle('is-selected', lbl.contains(field)));
      const sec = current();
      if (sec.type === 'listening' || sec.type === 'reading') renderListeningPartBar(sec);
    } else if (field.matches('[data-mcq-two-keys]')) {
      const keys = field.dataset.mcqTwoKeys.split(',');
      const box = field.closest('.lp-mcq-two-card');
      const checked = box ? Array.from(box.querySelectorAll('input[data-mcq-two-keys]:checked')) : [];
      if (checked.length > 2) {
        field.checked = false;
        showToast('Choose only TWO letters (uncheck one first).');
        return;
      }
      const letters = checked.map(c => c.value).sort();
      keys.forEach((k, idx) => { answers[k] = letters[idx] || ''; });
      saveDraft();
      refreshListeningView();
    }
  });

  root.addEventListener('dragstart', event => {
    const chip = event.target.closest('[data-drag-val]');
    if (!chip || !event.dataTransfer) return;
    event.dataTransfer.setData('text/plain', chip.dataset.dragVal);
    event.dataTransfer.effectAllowed = 'copyMove';
  });

  root.addEventListener('dragover', event => {
    const zone = event.target.closest('[data-drop-key]');
    if (!zone) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    zone.classList.add('is-over');
  });

  root.addEventListener('dragleave', event => {
    const zone = event.target.closest('[data-drop-key]');
    if (zone) zone.classList.remove('is-over');
  });

  root.addEventListener('drop', event => {
    const zone = event.target.closest('[data-drop-key]');
    if (!zone || !event.dataTransfer) return;
    event.preventDefault();
    zone.classList.remove('is-over');
    const val = event.dataTransfer.getData('text/plain');
    if (!val) return;
    answers[zone.dataset.dropKey] = val;
    pickedDragVal = null;
    saveDraft();
    refreshListeningView();
  });

  window.addEventListener('beforeunload', () => {
    clearInterval(sectionTimer);
    clearInterval(speakingClock);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (mediaRecorder && mediaRecorder.state === 'recording') { try { mediaRecorder.stop(); } catch (_) {} }
    stopTracks();
    Object.values(recordings).forEach(record => { if (record.url) URL.revokeObjectURL(record.url); });
  });

  intro();
}());
