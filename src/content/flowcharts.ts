/**
 * Workflow maps for the IIIT Hyderabad project, in priority order.
 * Node labels follow the internship flowcharts.
 */

export type WorkflowStep = {
  text: string;
  kind?: "start" | "decision" | "end";
  /** The "No" branch of a decision. */
  branch?: string;
};

export type Workflow = {
  id: string;
  number: string;
  tab: string;
  title: string;
  subtitle: string;
  steps: readonly WorkflowStep[];
  note?: string;
};

export const workflows: readonly Workflow[] = [
  {
    id: "overall",
    number: "01",
    tab: "Overall workflow",
    title: "Overall internship workflow",
    subtitle: "High-level map of the speech and NLP work",
    steps: [
      { text: "Internship begins", kind: "start" },
      { text: "Audio and transcript collection" },
      { text: "Dataset inspection and listening" },
      { text: "Audio cleaning and transcript verification" },
      { text: "Dataset preparation and annotation" },
      { text: "Wav2Vec2 experiments / parallel speech and transcript tasks" },
      { text: "Whisper fine-tuning" },
      { text: "Vaani / IndicWav2Vec evaluation" },
      { text: "ASR output analysis" },
      { text: "LLM-based transcript post-processing" },
      { text: "Model and output evaluation" },
      { text: "Documentation and reporting", kind: "end" },
    ],
    note: "Connected work areas, not necessarily one implementation pipeline.",
  },
  {
    id: "wav-txt",
    number: "02",
    tab: "WAV–TXT pipeline",
    title: "WAV–TXT Telugu–English code-mixing",
    subtitle: "Transcript normalisation over existing file pairs",
    steps: [
      { text: "Input WAV and TXT files", kind: "start" },
      { text: "Read dataset files" },
      { text: "Match WAV and TXT" },
      { text: "Validate file pairs" },
      { text: "Read original Telugu transcript" },
      { text: "Identify English terms" },
      { text: "Convert English terms to lowercase" },
      { text: "Preserve Telugu text" },
      { text: "Generate Telugu–English code-mixed transcript" },
      { text: "Save original TXT and code-mixed TXT" },
      { text: "Generate CSV metadata" },
      { text: "Associate audio paths" },
      { text: "Processed dataset", kind: "end" },
    ],
    note: "Works on existing file pairs; it does not generate ASR predictions.",
  },
  {
    id: "wav2vec2",
    number: "03",
    tab: "Wav2Vec2",
    title: "Wav2Vec2 model experimentation",
    subtitle: "Fine-tuning and evaluation loop",
    steps: [
      { text: "Prepared speech dataset", kind: "start" },
      { text: "Audio preprocessing" },
      { text: "Convert audio to 16 kHz" },
      { text: "Prepare training and validation sets" },
      { text: "Load Wav2Vec2 base model" },
      { text: "Configure training" },
      { text: "Fine-tune model" },
      { text: "Validate model" },
      { text: "Generate predictions" },
      { text: "Calculate WER" },
      {
        text: "Performance acceptable?",
        kind: "decision",
        branch: "No — analyse errors and training behaviour, then adjust",
      },
      { text: "Record results" },
      { text: "Model evaluation", kind: "end" },
    ],
  },
  {
    id: "indicwav2vec",
    number: "04",
    tab: "IndicWav2Vec",
    title: "Vaani / IndicWav2Vec evaluation",
    subtitle: "Telugu checkpoint on CS_test WAV/TXT pairs",
    steps: [
      { text: "CS_test dataset", kind: "start" },
      { text: "Access WAV and TXT files" },
      { text: "Verify matched audio and reference pairs" },
      { text: "Load IndicWav2Vec Telugu checkpoint" },
      { text: "Prepare audio input" },
      { text: "Run ASR inference" },
      { text: "Generate raw predictions" },
      { text: "Compare predictions with TXT references" },
      { text: "Identify recognition errors" },
      { text: "Evaluate transcription quality" },
      { text: "Vaani evaluation results", kind: "end" },
    ],
  },
  {
    id: "llm",
    number: "05",
    tab: "LLM correction",
    title: "LLM-based ASR post-processing",
    subtitle: "Correcting raw predictions before evaluation",
    steps: [
      { text: "Raw ASR prediction", kind: "start" },
      { text: "Identify transcription errors" },
      { text: "Pass text to an LLM" },
      { text: "Apply Telugu language context" },
      { text: "Correct Telugu words and spelling" },
      { text: "Normalise English terms" },
      { text: "Generate corrected transcript" },
      { text: "Compare with reference transcript" },
      { text: "Analyse corrections" },
      { text: "Post-processing evaluation", kind: "end" },
    ],
  },
  {
    id: "dataset",
    number: "06",
    tab: "Dataset prep",
    title: "Audio dataset preparation",
    subtitle: "Preparation and verification before training",
    steps: [
      { text: "Audio dataset received", kind: "start" },
      { text: "Collect WAV files and transcripts" },
      { text: "Inspect dataset structure" },
      { text: "Listen to audio samples" },
      {
        text: "Audio usable?",
        kind: "decision",
        branch: "No — identify corrupted files, then clean or exclude",
      },
      { text: "Verify transcript" },
      {
        text: "Audio and transcript match?",
        kind: "decision",
        branch: "No — correct or flag, then recheck",
      },
      { text: "Organise dataset" },
      { text: "Prepare training and validation data" },
      { text: "Prepared dataset", kind: "end" },
    ],
  },
  {
    id: "whisper",
    number: "07",
    tab: "Whisper",
    title: "Whisper experimentation",
    subtitle: "Separate experiment for Telugu and English audio",
    steps: [
      { text: "Prepared Telugu and English audio", kind: "start" },
      { text: "Prepare dataset" },
      { text: "Verify audio and transcripts" },
      { text: "Load Whisper model" },
      { text: "Configure fine-tuning" },
      { text: "Train model" },
      { text: "Run inference" },
      { text: "Generate transcripts" },
      { text: "Compare with reference transcripts" },
      { text: "Calculate WER and CER" },
      { text: "Analyse model performance" },
      { text: "Document results", kind: "end" },
    ],
  },
  {
    id: "s2s-mos",
    number: "08",
    tab: "S2S-MOS",
    title: "S2S-MOS evaluation",
    subtitle: "Listening and quality-assessment workflow",
    steps: [
      { text: "Audio samples received", kind: "start" },
      { text: "Organise evaluation dataset" },
      { text: "Listen to audio samples" },
      { text: "Perform quality assessment" },
      { text: "Record evaluation results" },
      { text: "Analyse sample-level results" },
      { text: "Summarise evaluation" },
      { text: "Evaluation report", kind: "end" },
    ],
  },
];
