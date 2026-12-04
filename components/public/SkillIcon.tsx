export function SkillIcon({ name }: { name: string }) {
  const n = name.toLowerCase();
  let iconUrl = "";

  if (n.includes("react")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg";
  else if (n.includes("next")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg";
  else if (n.includes("typescript") || n === "ts") iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg";
  else if (n.includes("javascript") || n === "js") iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg";
  else if (n.includes("tailwind")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg";
  else if (n.includes("node")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg";
  else if (n.includes("express")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg";
  else if (n.includes("mongo")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg";
  else if (n.includes("git")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg";
  else if (n.includes("html")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg";
  else if (n.includes("css")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg";
  else if (n.includes("python")) iconUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg";

  const needsWhiteBg = n.includes("next") || n.includes("express");

  if (!iconUrl) {
    return (
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-amber-500 text-white flex items-center justify-center font-mono font-bold text-sm">
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center p-2 ${needsWhiteBg ? "bg-white" : "bg-white/10 border border-fuchsia-400/25"}`}>
      <img src={iconUrl} alt={name} className="w-6 h-6 object-contain" />
    </div>
  );
}
