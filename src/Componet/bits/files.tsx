type FilesProps = {
  files: string[];
};

const Files = ({ files }: FilesProps) => {
  return (
    <div
      className="grid items-center text-center"
      style={{
        gridTemplateColumns: "repeat(8, var(--tile-size))",
        height: "calc(.25 * var(--tile-size))",
        color: "var(--dark-tile)",
      }}
    >
      {files.map((file) => (
        <span key={file}>{file}</span>
      ))}
    </div>
  );
};

export default Files;
