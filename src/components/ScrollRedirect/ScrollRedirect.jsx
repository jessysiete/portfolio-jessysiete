import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ScrollRedirect({ to, hash }) {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(to, { replace: true });

    const frame = requestAnimationFrame(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "instant" });
    });

    return () => cancelAnimationFrame(frame);
  }, [navigate, to, hash]);

  return null;
}
