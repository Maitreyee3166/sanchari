import { useLottie } from "lottie-react";
import notFound from "../services/json/notFound/NotFound.json";

const NotFound = () => {

  const lottie = useLottie({ src: notFound, autoplay: true, loop: true });
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="absolute -top-20 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute -left-20 h-48 w-48 rounded-full bg-teal-500/20 blur-3xl" />

      <div ref={lottie.setDisplayRef} style={{ height: 460 }} />

    </div>
  );
};

export default NotFound;