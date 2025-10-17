import Papa from "papaparse";
import { useState } from "react";

export default function UploadForm({ onData }) {
  const [fileName, setFileName] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => onData(results.data),
    });
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
        📂 Upload CSV File
      </h2>
      <p className="text-gray-500 text-center mb-6">
        Drag & drop your CSV here or click to browse
      </p>

      <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-blue-400 rounded-xl cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
        <input
          type="file"
          accept=".csv"
          onChange={handleUpload}
          className="hidden"
        />
        <span className="text-blue-600 font-medium">
          {fileName || "Choose a file"}
        </span>
      </label>

      {fileName && (
        <p className="mt-4 text-sm text-green-600 text-center">
          ✅ {fileName} uploaded successfully
        </p>
      )}
    </div>
  );
}