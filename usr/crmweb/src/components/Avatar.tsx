import { colorForString, initials } from "../lib/format";

export default function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const [first, second] = (name || "?").split(" ");
  return (
    <span
      className="avatar"
      style={{ background: colorForString(name || "?"), width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials(first, second)}
    </span>
  );
}
