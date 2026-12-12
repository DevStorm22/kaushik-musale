import { useEffect, useState } from "react";

function TypeWriterEffect() {
  const roles = [
    "Cyber Security",
    "Network Engineering",
    "Full-Stack Web Developement",
    "Social Media Management",
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout;
    if (!isDeleting && text.length < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, text.length + 1));
      }, 90);
    } else if (!isDeleting && text.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 500);
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, text.length - 1));
      }, 45);
    } else {
      setIsDeleting(false);
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentRoleIndex]);

  return (
    <spam className="flex">
      <p className="text-white text-underline text-3xl md:text-4xl">
        {text}
        <spam className="animate-pulse">|</spam>
      </p>
    </spam>
  );
}

export default TypeWriterEffect;
