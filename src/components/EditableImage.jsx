import { useRef, useState } from "react";
import { Pencil } from "lucide-react";

export default function EditableImage({
  src,
  alt,
  className,
  imgClassName,
  onReplace,
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    // const { file_url } = await base44.integrations.Core.UploadFile({ file });
    // setImgSrc(file_url);
    if (onReplace) onReplace(file_url);
    setUploading(false);
  };

  return (
    <div className={`relative group ${className || ""}`}>
      <img
        src={imgSrc}
        alt={alt}
        className={imgClassName || "w-full h-full object-cover"}
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button
          onClick={() => inputRef.current.click()}
          disabled={uploading}
          className="flex items-center gap-2 bg-black/70 border border-gold/60 text-gold px-4 py-2 text-xs tracking-widest uppercase hover:bg-gold/20 transition-all"
        >
          {uploading ? (
            <span className="animate-spin border-2 border-gold border-t-transparent rounded-full w-4 h-4 inline-block" />
          ) : (
            <Pencil size={13} />
          )}
          {uploading ? "Uploading..." : "Replace Image"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}
