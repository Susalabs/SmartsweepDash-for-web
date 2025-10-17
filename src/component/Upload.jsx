import UploadForm from "./UploadForm";

export default function Upload({ onUpload }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 transition-transform transform hover:scale-[1.01]">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-4 text-center">
          📂 Upload Robot Data
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Upload a <span className="font-semibold">CSV file</span> to update your IoT dashboard
        </p>
        <UploadForm onData={onUpload} />
      </div>
    </div>
  );
}