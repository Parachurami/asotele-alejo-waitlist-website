import Embers from "./Embers";

// Shown until a trailer is configured: a slow, blurred push-in on the key art
// with rising embers, so the page still feels alive.
export default function AmbientBackground() {
  return (
    <div className="absolute inset-0">
      <div
        className="animate-slow-zoom absolute inset-0 bg-[length:140%_auto] bg-center bg-no-repeat opacity-35 blur-2xl"
        style={{ backgroundImage: "url(/logo.png)" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_bottom,rgba(179,18,27,0.45),transparent_70%)]" />
      <Embers />
    </div>
  );
}
