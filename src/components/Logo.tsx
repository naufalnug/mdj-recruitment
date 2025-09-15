import Image from "next/image";

export default function Logo() {
  return (
    <div className="absolute top-4 left-4 z-10">
      <Image
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABLAAAASwCAYAAABKrJ+kAAAACXBIWXMAAAsTAAALEwEAmpwYAAABbmlDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjarY6xSsNQFEDPi6LiUCsEcXB4kygotupgxqQtRRCs1SHJ1qShSmkSXl7VfoSjWwcXd7/AyVFwUPwC/0Bx6uAQIYODCJ7p3nfPfTA8J5ajSlcZVWX0jeKGPUkNtElp/8OnzNdT30kOx2vz3AHHf8AaO1ZiD9kvP+gWpmUmNQb8ykJA0r9DjTZf8KQJQf8uH7fJ8s5VzjbF++xtI8i87OQHD6B7HVHFW+SHYRDPsHJy66SrKqoWOaHy5oGjZTY+3iQA9f+EfELEwkhxWRAFBJERAFwYJJGNVJzgOTLFm3GRJSRvVGjGLBzm/rgVdwvmK5d0WKmvpkNAAQDQf0BEQjQWGNnLOCuP/jTJcVSzVLBHjTM8I8DwqREQ14rZvjBIYgqKULwISVCMDW7KUWnJgJuDSxkUIEXUfUyNbPGVsWvWyQ5MASdHs5wgRg=="
        alt="MDJ Group Logo"
        width={120}
        height={60}
        className="object-contain"
        priority
      />
    </div>
  );
}
