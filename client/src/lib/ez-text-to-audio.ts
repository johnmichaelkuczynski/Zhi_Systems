export const ezTextToAudio = {
  emoji: "🎧",
  tagline: "Turn a paragraph or a full document into a downloadable MP3.",
  sections: [
    {
      emoji: "📄",
      title: "Add your writing",
      body: `Type or paste text, or drag in a TXT, DOCX, or PDF file. You can also use **Upload**. Review and edit the extracted text before recording. PDFs need selectable text; image-only scans aren’t supported.

No login is required, and there’s no character limit.`,
    },
    {
      emoji: "🎙️",
      title: "Preview 28 American and British voices",
      body: `Choose **Hear my text** to compare voices using the opening lines of your own work. If the text box is empty, **Play sample** reads a sample sentence instead.

Set the narration speed from **0.5× to 2×**. The app remembers your last voice selection for your next visit.`,
    },
    {
      emoji: "🎧",
      title: "Generate, listen and download",
      body: `Select **Generate** to start recording. For long documents, the app splits the text at sentence boundaries, shows progress as it narrates each section, and combines the result into one MP3.

Listen in the built-in player or select **Download MP3**. Recordings are temporary, so download any you want to keep.`,
    },
    {
      emoji: "🛠️",
      title: "How speech is generated",
      body: `The open-source Kokoro-82M model runs on the app’s own server CPU. No outside speech service receives your text, and no chatbot rewrites it. Long documents can take time to process.`,
    },
  ],
};
