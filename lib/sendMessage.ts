export async function* sendMessage(messages: any[]) {
  const response = await fetch("http://127.0.0.1:8000/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messages }),
  });

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n").filter((l) => l.startsWith("data:"));

    for (const line of lines) {
      if (line === "data: [DONE]") return;

      const json = JSON.parse(line.replace("data: ", ""));
      if (json?.content) {
        yield json.content; // yield each token
      }
    }
  }
}
