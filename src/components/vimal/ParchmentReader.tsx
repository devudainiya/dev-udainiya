interface ParchmentReaderProps {
  work: {
    title: string;
    content: string;
  } | null;

  onClose: () => void;
}

export default function ParchmentReader({
  work,
  onClose,
}: ParchmentReaderProps) {

  if (!work) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-[100]
      bg-black/60
      backdrop-blur-md
      flex
      items-center
      justify-center
      p-6
      "
    >

      <div
        className="
        w-full
        max-w-4xl
        h-[85vh]
        rounded-3xl
        bg-[#f4ecd8]
        shadow-2xl
        overflow-auto
        p-12
        "
      >

        <h2 className="text-4xl font-serif text-center">
  {work.title}
  <div className="flex justify-end">

  <button
    onClick={onClose}
    className="text-2xl text-gray-700 hover:text-black"
  >
    ✕
  </button>

</div>

</h2>

        <p className="mt-12 leading-10 text-xl whitespace-pre-line">

          {work.content || "Full text coming soon."}

        </p>
        

      </div>

    </div>
    
  );
}