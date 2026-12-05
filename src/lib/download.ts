// Starts a download by navigating to a URL that responds with
// `Content-Disposition: attachment`. The browser saves the file and stays on
// the page, and no CORS is needed because the page never reads the response.
export function downloadFile(url: string): void {
  const a = document.createElement("a");
  a.href = url;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
