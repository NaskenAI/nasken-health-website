import { Link, useLocation, useNavigate } from "react-router-dom";

type Props = {
  /** id of a section on the home page */
  id: string;
  className?: string;
  onNavigate?: () => void;
  children: React.ReactNode;
};

// Link to a home-page section from any page. On the home page it scrolls directly,
// so clicking the same link twice still works.
export default function SectionLink({ id, className, onNavigate, children }: Props) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <Link
      to={`/#${id}`}
      className={className}
      onClick={(e) => {
        onNavigate?.();
        if (pathname !== "/") return;
        e.preventDefault();
        navigate({ hash: `#${id}` }, { replace: true });
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      }}
    >
      {children}
    </Link>
  );
}
