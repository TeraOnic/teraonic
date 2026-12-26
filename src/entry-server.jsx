import { Buffer } from "node:buffer";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { getSeo } from "./seo.js";

// Wait for the same lazy routes as the browser before writing static HTML.
export function render(url) {
  return new Promise((resolve, reject) => {
    const parts = [];
    const output = new Writable({
      write(chunk, encoding, done) {
        parts.push(chunk);
        done();
      },
    });
    output.on("error", reject);
    output.on("finish", () => resolve({ html: Buffer.concat(parts).toString(), seo: getSeo(url) }));
    const stream = renderToPipeableStream(
      <MemoryRouter initialEntries={[url === "/" ? url : url + "/"]}>
        <App />
      </MemoryRouter>,
      {
        onAllReady() { stream.pipe(output); },
        onError: reject,
        onShellError: reject,
      },
    );
  });
}
